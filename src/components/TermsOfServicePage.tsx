import React, { useState } from 'react';
import {
  ArrowLeft,
  Ban,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Info,
  Mail,
} from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import {
  LICENSE_HIGHLIGHTS,
  LicenseHighlight,
  TERMS_SECTIONS,
} from '../data/legalDocumentsData';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * 利用規約（ライセンス表記）ページコンポーネント。
 * 商用利用・クレジット任意・加工改変の自由・禁止事項・著作権および個別許諾窓口を明示する。
 */

export interface TermsOfServicePageProps {
  readonly onBackToCatalog: () => void;
  readonly onOpenContact: () => void;
  readonly onCopyText: (text: string, label: string) => Promise<void>;
}

export const TermsOfServicePage: React.FC<TermsOfServicePageProps> = ({
  onBackToCatalog,
  onOpenContact,
  onCopyText,
}) => {
  const [copiedCredit, setCopiedCredit] = useState<boolean>(false);

  const handleCopyCredit = async (): Promise<void> => {
    await onCopyText(APP_CONFIG.site.creditSample, 'クレジット表記例');
    setCopiedCredit(true);
    window.setTimeout(() => setCopiedCredit(false), 1600);
  };

  /** 要点カードのトーンに応じたスタイルとアイコンを返す */
  const renderHighlightCard = (item: LicenseHighlight): React.ReactElement => {
    const cardClass =
      item.tone === 'allowed'
        ? GLOBAL_THEME.legalPage.summaryCardAllowed
        : item.tone === 'prohibited'
          ? GLOBAL_THEME.legalPage.summaryCardProhibited
          : GLOBAL_THEME.legalPage.summaryCardInfo;

    const iconClass =
      item.tone === 'allowed'
        ? GLOBAL_THEME.legalPage.summaryIconAllowed
        : item.tone === 'prohibited'
          ? GLOBAL_THEME.legalPage.summaryIconProhibited
          : GLOBAL_THEME.legalPage.summaryIconInfo;

    const icon =
      item.tone === 'allowed' ? (
        <CheckCircle2 size={18} aria-hidden="true" />
      ) : item.tone === 'prohibited' ? (
        <Ban size={18} aria-hidden="true" />
      ) : (
        <Info size={18} aria-hidden="true" />
      );

    return (
      <div key={item.id} className={cardClass}>
        <div className={iconClass}>{icon}</div>
        <div className="min-w-0 flex flex-col gap-1">
          <h2 className={`${GLOBAL_THEME.typography.cardTitle} ${GLOBAL_THEME.text.primary}`}>
            {item.title}
          </h2>
          <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
            {item.summary}
          </p>
        </div>
      </div>
    );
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
          最終改定日: {APP_CONFIG.site.lastUpdatedJa}
        </span>
      </div>

      {/* ページヘッダー */}
      <header className={GLOBAL_THEME.legalPage.heroCard}>
        <div className={GLOBAL_THEME.legalPage.heroHeader}>
          <div className={GLOBAL_THEME.legalPage.heroIconBox} aria-hidden="true">
            <FileText size={22} />
          </div>
          <div className={GLOBAL_THEME.legalPage.heroTitleStack}>
            <h1 className={`${GLOBAL_THEME.typography.heroTitle} ${GLOBAL_THEME.text.primary}`}>
              利用規約（ライセンス表記）
            </h1>
            <p className={`${GLOBAL_THEME.typography.body} ${GLOBAL_THEME.text.secondary}`}>
              {APP_CONFIG.appName} に収録されたSVGアイコン素材・PNG書き出しデータのご利用条件です。個人・商用を問わず安心してご活用いただけるようルールを定めています。
            </p>
          </div>
        </div>
      </header>

      {/* ライセンス要点サマリー 4カード */}
      <section aria-label="ライセンスの要点" className={GLOBAL_THEME.legalPage.summaryGrid}>
        {LICENSE_HIGHLIGHTS.map(renderHighlightCard)}
      </section>

      {/* 利用規約本文 */}
      <article aria-label="利用規約本文" className={GLOBAL_THEME.legalPage.documentCard}>
        {TERMS_SECTIONS.map((section) => (
          <section key={section.id} className={GLOBAL_THEME.legalPage.articleSection}>
            <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, index) => (
              <p
                key={`${section.id}-p-${index}`}
                className={`${GLOBAL_THEME.typography.body} ${GLOBAL_THEME.text.secondary}`}
              >
                {paragraph}
              </p>
            ))}
            {section.bullets.length > 0 && (
              <ul className={GLOBAL_THEME.legalPage.bulletList}>
                {section.bullets.map((bullet, index) => (
                  <li
                    key={`${section.id}-b-${index}`}
                    className={`${GLOBAL_THEME.typography.body} ${GLOBAL_THEME.text.secondary}`}
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            )}

            {/* 第3条のみクレジット記載例のコピー枠を付記 */}
            {section.id === 'credit' && (
              <div className={GLOBAL_THEME.legalPage.creditBox}>
                <div className="min-w-0 flex flex-col gap-0.5">
                  <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
                    表記いただける場合の例（任意）
                  </span>
                  <code className={`${GLOBAL_THEME.typography.code} ${GLOBAL_THEME.text.primary}`}>
                    {APP_CONFIG.site.creditSample}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCredit}
                  className={GLOBAL_THEME.contactForm.secondaryButton}
                >
                  {copiedCredit ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>コピーしました</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>表記例をコピー</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </section>
        ))}
      </article>

      {/* 個別許諾・お問い合わせ導線 */}
      <aside className={GLOBAL_THEME.legalPage.ctaBar}>
        <div className="flex flex-col gap-1 min-w-0">
          <h2 className={`${GLOBAL_THEME.typography.cardTitle} ${GLOBAL_THEME.text.primary}`}>
            著作権の確認やライセンス外での利用相談（個別許諾）について
          </h2>
          <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
            利用可否のご質問や個別ライセンスのご相談は、お問い合わせ窓口よりお気軽にご連絡ください。
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenContact}
          className={GLOBAL_THEME.contactForm.submitButton}
        >
          <Mail size={16} aria-hidden="true" />
          <span>お問い合わせ窓口へ</span>
        </button>
      </aside>
    </main>
  );
};
