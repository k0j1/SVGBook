import React from 'react';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { PRIVACY_SECTIONS } from '../data/legalDocumentsData';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * プライバシーポリシーページコンポーネント。
 * お問い合わせ時の個人情報取り扱い、ローカルストレージ利用、および Google AdSense 広告配信について明示する。
 */

export interface PrivacyPolicyPageProps {
  readonly onBackToCatalog: () => void;
  readonly onOpenContact: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onBackToCatalog,
  onOpenContact,
}) => {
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
            <ShieldCheck size={22} />
          </div>
          <div className={GLOBAL_THEME.legalPage.heroTitleStack}>
            <h1 className={`${GLOBAL_THEME.typography.heroTitle} ${GLOBAL_THEME.text.primary}`}>
              プライバシーポリシー
            </h1>
            <p className={`${GLOBAL_THEME.typography.body} ${GLOBAL_THEME.text.secondary}`}>
              {APP_CONFIG.appName}（運営: {APP_CONFIG.site.operatorName}）における個人情報の保護、Cookie および広告配信サービスの利用方針について定めています。
            </p>
          </div>
        </div>
      </header>

      {/* プライバシーポリシー本文 */}
      <article aria-label="プライバシーポリシー本文" className={GLOBAL_THEME.legalPage.documentCard}>
        {PRIVACY_SECTIONS.map((section) => (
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
          </section>
        ))}
      </article>

      {/* お問い合わせ導線 */}
      <aside className={GLOBAL_THEME.legalPage.ctaBar}>
        <div className="flex flex-col gap-1 min-w-0">
          <h2 className={`${GLOBAL_THEME.typography.cardTitle} ${GLOBAL_THEME.text.primary}`}>
            個人情報・プライバシーに関するお問い合わせ
          </h2>
          <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
            本ポリシーに関するご質問や開示・削除のご請求は、お問い合わせ窓口よりご連絡ください。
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
