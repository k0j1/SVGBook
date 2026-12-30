import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import {
  INQUIRY_CATEGORIES,
  InquiryCategoryId,
} from '../data/legalDocumentsData';
import {
  ContactInquiryPayload,
  ContactMailService,
  ContactSubmitResult,
  ContactValidationErrors,
} from '../services/ContactMailService';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * お問い合わせ窓口ページコンポーネント。
 * 著作権に関する確認、不具合の報告、ライセンス外での利用相談（個別許諾）等を受け付け、
 * 送信された内容を k0j123t@gmail.com 宛にメール送信する。
 */

export interface ContactPageProps {
  readonly onBackToCatalog: () => void;
  readonly onOpenTerms: () => void;
  readonly onOpenPrivacy: () => void;
  readonly onCopyText: (text: string, label: string) => Promise<void>;
}

const INITIAL_PAYLOAD: ContactInquiryPayload = {
  category: 'copyright',
  name: '',
  email: '',
  assetRef: '',
  message: '',
  agreedToPrivacy: false,
  honeypot: '',
};

export const ContactPage: React.FC<ContactPageProps> = ({
  onBackToCatalog,
  onOpenTerms,
  onOpenPrivacy,
  onCopyText,
}) => {
  const mailService = useMemo(() => new ContactMailService(), []);

  const [payload, setPayload] = useState<ContactInquiryPayload>(INITIAL_PAYLOAD);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitResult, setSubmitResult] = useState<ContactSubmitResult | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const updateField = <K extends keyof ContactInquiryPayload>(
    key: K,
    value: ContactInquiryPayload[K]
  ): void => {
    setPayload((prev) => ({
      ...prev,
      [key]: value,
    }));
    // 該当フィールドのエラー表示を入力修正時に即時クリア
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof ContactValidationErrors];
        return next;
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setSubmitResult(null);

    const validationErrors = mailService.validate(payload);
    if (mailService.hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const result = await mailService.sendInquiry(payload);
      setSubmitResult(result);
      if (result.ok) {
        setPayload({
          ...INITIAL_PAYLOAD,
          category: payload.category,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmailAddress = async (): Promise<void> => {
    await onCopyText(APP_CONFIG.site.contactEmail, 'お問い合わせメールアドレス');
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1600);
  };

  const handleCopyDraftSummary = async (): Promise<void> => {
    const summary = mailService.buildPlainTextSummary(payload);
    await onCopyText(summary, '入力内容');
  };

  return (
    <main className={GLOBAL_THEME.legalPage.container}>
      {/* 上部ナビゲーション行 */}
      <div className={GLOBAL_THEME.legalPage.backRow}>
        <button
          type="button"
          onClick={onBackToCatalog}
          className={GLOBAL_THEME.legalPage.backButton}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>SVG一覧へ戻る</span>
        </button>
        <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
          送信先: {APP_CONFIG.site.contactEmail}
        </span>
      </div>

      {/* ページヘッダー */}
      <header className={GLOBAL_THEME.legalPage.heroCard}>
        <div className={GLOBAL_THEME.legalPage.heroHeader}>
          <div className={GLOBAL_THEME.legalPage.heroIconBox} aria-hidden="true">
            <Mail size={22} />
          </div>
          <div className={GLOBAL_THEME.legalPage.heroTitleStack}>
            <h1 className={`${GLOBAL_THEME.typography.heroTitle} ${GLOBAL_THEME.text.primary}`}>
              お問い合わせ窓口
            </h1>
            <p className={`${GLOBAL_THEME.typography.body} ${GLOBAL_THEME.text.secondary}`}>
              著作権に関する確認、不具合の報告、ライセンス外での利用相談（個別許諾）などを受け付けています。送信された内容は {APP_CONFIG.site.contactEmail} 宛にメールで届きます。
            </p>
          </div>
        </div>
      </header>

      <div className={GLOBAL_THEME.contactForm.layoutGrid}>
        {/* 左カラム: 入力フォーム本体 */}
        <section aria-label="お問い合わせ入力フォーム" className={GLOBAL_THEME.contactForm.formColumn}>
          {/* 送信完了またはエラー結果バナー */}
          {submitResult && (
            <div
              role="status"
              aria-live="polite"
              className={
                submitResult.ok
                  ? GLOBAL_THEME.contactForm.statusBannerSuccess
                  : GLOBAL_THEME.contactForm.statusBannerError
              }
            >
              <div className="flex items-start gap-2.5">
                {submitResult.ok ? (
                  <CheckCircle2
                    size={18}
                    aria-hidden="true"
                    className={`${GLOBAL_THEME.text.success} shrink-0 mt-0.5`}
                  />
                ) : (
                  <AlertCircle
                    size={18}
                    aria-hidden="true"
                    className={`${GLOBAL_THEME.text.error} shrink-0 mt-0.5`}
                  />
                )}
                <div className="min-w-0 flex flex-col gap-1">
                  <h2
                    className={`${GLOBAL_THEME.typography.cardTitle} ${
                      submitResult.ok ? GLOBAL_THEME.text.success : GLOBAL_THEME.text.error
                    }`}
                  >
                    {submitResult.ok ? 'お問い合わせを送信しました' : '送信を完了できませんでした'}
                  </h2>
                  <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.primary}`}>
                    {submitResult.message}
                  </p>
                </div>
              </div>

              {!submitResult.ok && submitResult.fallbackMailtoHref && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={submitResult.fallbackMailtoHref}
                    className={GLOBAL_THEME.contactForm.submitButton}
                  >
                    <Mail size={15} aria-hidden="true" />
                    <span>メールアプリで送信する</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraftSummary}
                    className={GLOBAL_THEME.contactForm.secondaryButton}
                  >
                    <Copy size={14} aria-hidden="true" />
                    <span>入力内容をコピー</span>
                  </button>
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className={GLOBAL_THEME.contactForm.card}>
            {/* スパムボット対策用ハニーポット */}
            <div className={GLOBAL_THEME.contactForm.honeypotField} aria-hidden="true">
              <label htmlFor="contact-company-website">Website</label>
              <input
                id="contact-company-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={payload.honeypot}
                onChange={(event) => updateField('honeypot', event.target.value)}
              />
            </div>

            {/* 1. お問い合わせ種別 */}
            <fieldset className={GLOBAL_THEME.contactForm.fieldGroup}>
              <div className={GLOBAL_THEME.contactForm.labelRow}>
                <legend className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}>
                  お問い合わせ種別
                </legend>
                <span className={GLOBAL_THEME.contactForm.requiredMark}>必須</span>
              </div>

              <div className={GLOBAL_THEME.contactForm.categoryGrid}>
                {INQUIRY_CATEGORIES.map((category) => {
                  const isActive = payload.category === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => updateField('category', category.id as InquiryCategoryId)}
                      className={`${GLOBAL_THEME.contactForm.categoryOptionBase} ${
                        isActive
                          ? GLOBAL_THEME.contactForm.categoryOptionActive
                          : GLOBAL_THEME.contactForm.categoryOptionInactive
                      }`}
                    >
                      <span
                        className={`${GLOBAL_THEME.typography.cardTitle} ${
                          isActive ? GLOBAL_THEME.text.accent : GLOBAL_THEME.text.primary
                        }`}
                      >
                        {category.label}
                      </span>
                      <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}>
                        {category.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2. お名前 */}
            <div className={GLOBAL_THEME.contactForm.fieldGroup}>
              <div className={GLOBAL_THEME.contactForm.labelRow}>
                <label
                  htmlFor="contact-name"
                  className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}
                >
                  お名前（または組織・団体名）
                </label>
                <span className={GLOBAL_THEME.contactForm.requiredMark}>必須</span>
              </div>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                maxLength={80}
                placeholder="例: 山田 太郎 / 株式会社〇〇"
                value={payload.name}
                aria-invalid={Boolean(errors.name)}
                onChange={(event) => updateField('name', event.target.value)}
                className={
                  errors.name
                    ? GLOBAL_THEME.contactForm.textInputError
                    : GLOBAL_THEME.contactForm.textInput
                }
              />
              {errors.name && (
                <p role="alert" className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.error}`}>
                  {errors.name}
                </p>
              )}
            </div>

            {/* 3. 返信先メールアドレス */}
            <div className={GLOBAL_THEME.contactForm.fieldGroup}>
              <div className={GLOBAL_THEME.contactForm.labelRow}>
                <label
                  htmlFor="contact-email"
                  className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}
                >
                  返信先メールアドレス
                </label>
                <span className={GLOBAL_THEME.contactForm.requiredMark}>必須</span>
              </div>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="例: you@example.com"
                value={payload.email}
                aria-invalid={Boolean(errors.email)}
                onChange={(event) => updateField('email', event.target.value)}
                className={
                  errors.email
                    ? GLOBAL_THEME.contactForm.textInputError
                    : GLOBAL_THEME.contactForm.textInput
                }
              />
              {errors.email && (
                <p role="alert" className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.error}`}>
                  {errors.email}
                </p>
              )}
            </div>

            {/* 4. 対象アイコン名・コード（任意） */}
            <div className={GLOBAL_THEME.contactForm.fieldGroup}>
              <div className={GLOBAL_THEME.contactForm.labelRow}>
                <label
                  htmlFor="contact-asset-ref"
                  className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}
                >
                  対象のアイコン名・標本コード
                </label>
                <span className={GLOBAL_THEME.contactForm.optionalMark}>任意</span>
              </div>
              <input
                id="contact-asset-ref"
                type="text"
                maxLength={120}
                placeholder="例: ホーム / SVG-001（該当する素材がある場合）"
                value={payload.assetRef}
                aria-invalid={Boolean(errors.assetRef)}
                onChange={(event) => updateField('assetRef', event.target.value)}
                className={
                  errors.assetRef
                    ? GLOBAL_THEME.contactForm.textInputError
                    : GLOBAL_THEME.contactForm.textInput
                }
              />
              {errors.assetRef && (
                <p role="alert" className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.error}`}>
                  {errors.assetRef}
                </p>
              )}
            </div>

            {/* 5. お問い合わせ内容 */}
            <div className={GLOBAL_THEME.contactForm.fieldGroup}>
              <div className={GLOBAL_THEME.contactForm.labelRow}>
                <label
                  htmlFor="contact-message"
                  className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}
                >
                  お問い合わせ内容
                </label>
                <span
                  className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.text.muted}`}
                >
                  {payload.message.trim().length} / 2000文字
                </span>
              </div>
              <textarea
                id="contact-message"
                maxLength={2000}
                placeholder="著作権の確認事項、不具合が発生した環境・手順、個別許諾をご希望の用途などを具体的にご記入ください。"
                value={payload.message}
                aria-invalid={Boolean(errors.message)}
                onChange={(event) => updateField('message', event.target.value)}
                className={
                  errors.message
                    ? GLOBAL_THEME.contactForm.textareaError
                    : GLOBAL_THEME.contactForm.textarea
                }
              />
              {errors.message && (
                <p role="alert" className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.error}`}>
                  {errors.message}
                </p>
              )}
            </div>

            {/* 6. プライバシーポリシー同意 */}
            <div className={GLOBAL_THEME.contactForm.fieldGroup}>
              <div className={GLOBAL_THEME.contactForm.checkboxRow}>
                <input
                  id="contact-privacy-agree"
                  type="checkbox"
                  checked={payload.agreedToPrivacy}
                  onChange={(event) => updateField('agreedToPrivacy', event.target.checked)}
                  className={GLOBAL_THEME.contactForm.checkboxInput}
                />
                <label
                  htmlFor="contact-privacy-agree"
                  className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary} cursor-pointer`}
                >
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className={GLOBAL_THEME.legalPage.inlineLinkButton}
                  >
                    プライバシーポリシー
                  </button>
                  <span>
                    に同意のうえ、入力内容を {APP_CONFIG.site.contactEmail} 宛に送信します。
                  </span>
                </label>
              </div>
              {errors.agreedToPrivacy && (
                <p role="alert" className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.error}`}>
                  {errors.agreedToPrivacy}
                </p>
              )}
            </div>

            {/* 送信ボタン */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
                通常2〜3営業日以内を目安に返信いたします。
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className={GLOBAL_THEME.contactForm.submitButton}
              >
                <Send size={15} aria-hidden="true" />
                <span>{isSubmitting ? '送信中...' : 'この内容で送信する'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* 右カラム: 直接メール連絡先および関連ページ案内 */}
        <aside aria-label="直接の連絡先とご案内" className={GLOBAL_THEME.contactForm.infoColumn}>
          <div className={GLOBAL_THEME.contactForm.infoCard}>
            <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
              メールでの直接お問い合わせ
            </h2>
            <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
              添付ファイルがある場合やメールソフトから直接ご連絡いただく場合は、以下のアドレス宛にお送りください。
            </p>

            <div className={GLOBAL_THEME.contactForm.emailAddressBox}>
              <a
                href={`mailto:${APP_CONFIG.site.contactEmail}`}
                className={`${GLOBAL_THEME.typography.code} ${GLOBAL_THEME.text.accent} hover:underline truncate`}
              >
                {APP_CONFIG.site.contactEmail}
              </a>
              <button
                type="button"
                onClick={handleCopyEmailAddress}
                aria-label="メールアドレスをコピー"
                className={GLOBAL_THEME.contactForm.secondaryButton}
              >
                {copiedEmail ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>完了</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>コピー</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className={GLOBAL_THEME.contactForm.infoCard}>
            <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
              お問い合わせ前のご確認
            </h2>
            <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
              商用利用の可否やクレジット表記、禁止事項、個人情報の取り扱いについては各ガイドラインをご確認ください。
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={onOpenTerms}
                className={`${GLOBAL_THEME.contactForm.secondaryButton} justify-start w-full`}
              >
                <FileText size={14} aria-hidden="true" />
                <span>利用規約（ライセンス表記）を見る</span>
              </button>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className={`${GLOBAL_THEME.contactForm.secondaryButton} justify-start w-full`}
              >
                <ShieldCheck size={14} aria-hidden="true" />
                <span>プライバシーポリシーを見る</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
