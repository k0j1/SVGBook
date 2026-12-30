import { APP_CONFIG } from '../config/appConfig';
import {
  INQUIRY_CATEGORIES,
  InquiryCategoryDefinition,
  InquiryCategoryId,
} from '../data/legalDocumentsData';

/**
 * お問い合わせフォームの入力検証・メール送信（k0j123t@gmail.com 宛）・
 * およびオフライン／通信制限時の mailto フォールバック生成を担うサービスクラス。
 */

export interface ContactInquiryPayload {
  readonly category: InquiryCategoryId;
  readonly name: string;
  readonly email: string;
  readonly assetRef: string;
  readonly message: string;
  readonly agreedToPrivacy: boolean;
  /** スパムボット対策用ハニーポット項目（通常ユーザーは空） */
  readonly honeypot: string;
}

export interface ContactValidationErrors {
  readonly name?: string;
  readonly email?: string;
  readonly assetRef?: string;
  readonly message?: string;
  readonly agreedToPrivacy?: string;
}

export interface ContactSubmitResult {
  readonly ok: boolean;
  readonly message: string;
  readonly fallbackMailtoHref?: string;
}

export class ContactMailService {
  private static readonly EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  private static readonly REQUEST_TIMEOUT_MS = 12000;

  private readonly recipientEmail: string;
  private readonly formEndpoint: string;

  constructor(
    recipientEmail: string = APP_CONFIG.site.contactEmail,
    formEndpoint: string = APP_CONFIG.site.contactFormEndpoint
  ) {
    this.recipientEmail = recipientEmail;
    this.formEndpoint = formEndpoint;
  }

  /**
   * 選択されたお問い合わせ種別の定義を取得する。
   */
  public resolveCategory(categoryId: InquiryCategoryId): InquiryCategoryDefinition {
    return (
      INQUIRY_CATEGORIES.find((item) => item.id === categoryId) ??
      INQUIRY_CATEGORIES[0]
    );
  }

  /**
   * フォーム入力値のバリデーションを実行し、項目別エラーマップを返す。
   */
  public validate(payload: ContactInquiryPayload): ContactValidationErrors {
    const errors: {
      name?: string;
      email?: string;
      assetRef?: string;
      message?: string;
      agreedToPrivacy?: string;
    } = {};

    const trimmedName = payload.name.trim();
    const trimmedEmail = payload.email.trim();
    const trimmedAssetRef = payload.assetRef.trim();
    const trimmedMessage = payload.message.trim();

    if (!trimmedName) {
      errors.name = 'お名前（または団体名）を入力してください。';
    } else if (trimmedName.length > 80) {
      errors.name = 'お名前は80文字以内で入力してください。';
    }

    if (!trimmedEmail) {
      errors.email = '返信先のメールアドレスを入力してください。';
    } else if (
      trimmedEmail.length > 254 ||
      !ContactMailService.EMAIL_PATTERN.test(trimmedEmail)
    ) {
      errors.email = '有効なメールアドレス形式で入力してください。';
    }

    if (trimmedAssetRef.length > 120) {
      errors.assetRef = '対象アイコン名・コードは120文字以内で入力してください。';
    }

    if (!trimmedMessage) {
      errors.message = 'お問い合わせ内容を入力してください。';
    } else if (trimmedMessage.length < 10) {
      errors.message = 'お問い合わせ内容は10文字以上で具体的にご入力ください。';
    } else if (trimmedMessage.length > 2000) {
      errors.message = 'お問い合わせ内容は2000文字以内で入力してください。';
    }

    if (!payload.agreedToPrivacy) {
      errors.agreedToPrivacy = 'プライバシーポリシーへの同意が必要です。';
    }

    return errors;
  }

  /**
   * 入力エラーが存在するかどうかを判定する。
   */
  public hasErrors(errors: ContactValidationErrors): boolean {
    return Object.keys(errors).length > 0;
  }

  /**
   * メールアプリ起動用の mailto: リンク文字列を生成する。
   */
  public buildMailtoHref(payload: ContactInquiryPayload): string {
    const categoryDef = this.resolveCategory(payload.category);
    const subject = `【${APP_CONFIG.appName}】${categoryDef.mailSubjectPrefix}`;
    const body = this.buildPlainTextSummary(payload);
    return `mailto:${this.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  /**
   * クリップボードコピーやメール本文用の整形済みテキストを生成する。
   */
  public buildPlainTextSummary(payload: ContactInquiryPayload): string {
    const categoryDef = this.resolveCategory(payload.category);
    const lines = [
      `■ お問い合わせ種別: ${categoryDef.label}`,
      `■ お名前: ${payload.name.trim()}`,
      `■ 返信先メールアドレス: ${payload.email.trim()}`,
    ];
    if (payload.assetRef.trim()) {
      lines.push(`■ 対象アイコン名・コード: ${payload.assetRef.trim()}`);
    }
    lines.push(
      `■ アプリバージョン: ${APP_CONFIG.version}`,
      '',
      '■ お問い合わせ内容:',
      payload.message.trim()
    );
    return lines.join('\n');
  }

  /**
   * フォーム入力内容を HTTPS POST でメール配信エンドポイント経由にて
   * k0j123t@gmail.com 宛に送信する。
   * 通信障害やブロック発生時は例外を握りつぶさずフォールバック mailto 導線を返す。
   */
  public async sendInquiry(
    payload: ContactInquiryPayload
  ): Promise<ContactSubmitResult> {
    const errors = this.validate(payload);
    if (this.hasErrors(errors)) {
      return {
        ok: false,
        message: '入力内容に不備があります。赤字の項目をご確認ください。',
      };
    }

    // ハニーポットに入力がある自動ボット送信は外部送信せず静かに終了
    if (payload.honeypot.trim() !== '') {
      return {
        ok: true,
        message: `${this.recipientEmail} 宛にお問い合わせを送信しました。`,
      };
    }

    const categoryDef = this.resolveCategory(payload.category);
    const subject = `【${APP_CONFIG.appName}】${categoryDef.mailSubjectPrefix}（${payload.name.trim()} 様）`;
    const mailtoHref = this.buildMailtoHref(payload);

    const controller =
      typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId =
      controller !== null
        ? window.setTimeout(
            () => controller.abort(),
            ContactMailService.REQUEST_TIMEOUT_MS
          )
        : null;

    try {
      const response = await fetch(this.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller?.signal,
        body: JSON.stringify({
          name: payload.name.trim(),
          email: payload.email.trim(),
          category: categoryDef.label,
          assetRef: payload.assetRef.trim() || '指定なし',
          appVersion: APP_CONFIG.version,
          message: payload.message.trim(),
          _subject: subject,
          _replyto: payload.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      let parsedBody: { success?: boolean | string; message?: string } | null = null;
      try {
        parsedBody = (await response.json()) as {
          success?: boolean | string;
          message?: string;
        };
      } catch {
        parsedBody = null;
      }

      const isAccepted =
        response.ok &&
        (parsedBody === null ||
          parsedBody.success === true ||
          parsedBody.success === 'true');

      if (!isAccepted) {
        return {
          ok: false,
          message:
            'メール送信サービスへの接続が完了しませんでした。下の「メールアプリで送信」から直接お送りいただくことも可能です。',
          fallbackMailtoHref: mailtoHref,
        };
      }

      return {
        ok: true,
        message: `${this.recipientEmail} 宛にお問い合わせを送信しました。内容を確認のうえ折り返しご連絡いたします。`,
      };
    } catch {
      return {
        ok: false,
        message:
          '通信エラーまたはブラウザ制限により送信できませんでした。下の「メールアプリで送信」ボタン、またはメールアドレス宛に直接お送りください。',
        fallbackMailtoHref: mailtoHref,
      };
    } finally {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    }
  }
}
