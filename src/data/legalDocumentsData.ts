import { APP_CONFIG } from '../config/appConfig';

/**
 * 利用規約（ライセンス表記）、プライバシーポリシー、およびお問い合わせ種別の
 * 構造化データとドメインモデルを定義するモジュール。
 */

export type LicenseHighlightTone = 'allowed' | 'info' | 'prohibited';

export class LicenseHighlight {
  public readonly id: string;
  public readonly title: string;
  public readonly summary: string;
  public readonly tone: LicenseHighlightTone;

  constructor(params: {
    readonly id: string;
    readonly title: string;
    readonly summary: string;
    readonly tone: LicenseHighlightTone;
  }) {
    this.id = params.id;
    this.title = params.title;
    this.summary = params.summary;
    this.tone = params.tone;
  }
}

export class LegalSection {
  public readonly id: string;
  public readonly heading: string;
  public readonly paragraphs: readonly string[];
  public readonly bullets: readonly string[];

  constructor(params: {
    readonly id: string;
    readonly heading: string;
    readonly paragraphs: readonly string[];
    readonly bullets?: readonly string[];
  }) {
    this.id = params.id;
    this.heading = params.heading;
    this.paragraphs = params.paragraphs;
    this.bullets = params.bullets ?? [];
  }
}

export type InquiryCategoryId = 'copyright' | 'bug' | 'license' | 'other';

export class InquiryCategoryDefinition {
  public readonly id: InquiryCategoryId;
  public readonly label: string;
  public readonly description: string;
  public readonly mailSubjectPrefix: string;

  constructor(params: {
    readonly id: InquiryCategoryId;
    readonly label: string;
    readonly description: string;
    readonly mailSubjectPrefix: string;
  }) {
    this.id = params.id;
    this.label = params.label;
    this.description = params.description;
    this.mailSubjectPrefix = params.mailSubjectPrefix;
  }
}

/** 利用規約ページ上部のライセンス要点サマリー */
export const LICENSE_HIGHLIGHTS: readonly LicenseHighlight[] = [
  new LicenseHighlight({
    id: 'commercial',
    title: '商用利用 OK',
    summary:
      '個人・法人を問わず、Webサイト・アプリ・動画・プレゼン資料・印刷物などの商用案件に無料でご利用いただけます。',
    tone: 'allowed',
  }),
  new LicenseHighlight({
    id: 'credit',
    title: 'クレジット表記は任意',
    summary:
      'クレジット表記やリンクの掲載は必須ではありません。記載していただける場合は制作・運営の大きな励みになります。',
    tone: 'info',
  }),
  new LicenseHighlight({
    id: 'modify',
    title: '加工・改変は自由',
    summary:
      '色・サイズ・線幅・アニメーションの変更、一部パーツの編集、他素材との組み合わせなど自由にカスタマイズ可能です。',
    tone: 'allowed',
  }),
  new LicenseHighlight({
    id: 'prohibited',
    title: '再配布・販売・商標登録は不可',
    summary:
      '素材データ自体の再配布・販売、公序良俗に反するサイトでの利用、商標・意匠登録は禁止しています。',
    tone: 'prohibited',
  }),
];

/** 利用規約（ライセンス表記）の本文条項 */
export const TERMS_SECTIONS: readonly LegalSection[] = [
  new LegalSection({
    id: 'scope',
    heading: '第1条（適用範囲）',
    paragraphs: [
      `本利用規約（以下「本規約」といいます）は、${APP_CONFIG.site.operatorName}が運営する「${APP_CONFIG.appName}」（以下「本サイト」といいます）で提供するすべてのSVG素材・PNG書き出しデータ・アニメーションSVGコード（以下総称して「本素材」といいます）の利用条件を定めるものです。`,
      '本素材をダウンロード、コピー、または利用された時点で、本規約の内容に同意いただいたものとみなします。',
    ],
  }),
  new LegalSection({
    id: 'commercial-use',
    heading: '第2条（商用利用および利用許諾範囲）',
    paragraphs: [
      '本素材は、個人利用・法人利用・商用利用・非商用利用を問わず、本規約の禁止事項に該当しない範囲で無料にてご利用いただけます。事前の利用報告も不要です。',
    ],
    bullets: [
      '企業サイト、LP、Webサービス、SaaS、業務システム、スマートフォンアプリのUI素材としての利用',
      '受託制作・クライアントワークの成果物への組み込み',
      'プレゼン資料、社内ドキュメント、パンフレット、チラシ、書籍・電子書籍などの印刷物やデジタル資料での利用',
      'YouTube等の動画コンテンツ、SNS投稿、ブログ記事、技術解説記事内での利用',
    ],
  }),
  new LegalSection({
    id: 'credit',
    heading: '第3条（クレジット表記について）',
    paragraphs: [
      '本素材のご利用にあたり、クレジット表記や本サイトへのリンク掲載は「任意」です。必ずしも表記していただく必要はありません。',
      'もしクレジットやご紹介リンクを掲載いただける場合は、今後の素材追加や運営継続の大変大きな励みになります。',
    ],
  }),
  new LegalSection({
    id: 'modification',
    heading: '第4条（加工・改変の自由）',
    paragraphs: [
      '本素材は、用途やデザインシステムに合わせて自由に加工・改変してご利用いただけます。',
    ],
    bullets: [
      '色（fill / stroke）、サイズ、線幅、線端形状、不透明度の変更',
      'CSSやJavaScriptを用いたホバー・クリック・ローディング等のアニメーション付与および改変',
      'SVGパスや図形パーツの追加・削除・変形・他素材との合成',
      'PNG・WebP・ICO・PDF等、別フォーマットへの変換および埋め込み利用',
    ],
  }),
  new LegalSection({
    id: 'prohibited',
    heading: '第5条（禁止事項）',
    paragraphs: [
      '本素材の利用にあたり、以下の行為を禁止します。禁止事項に該当する利用や、ライセンス範囲を超える利用をご希望の場合は、事前にお問い合わせ窓口より個別許諾をご相談ください。',
    ],
    bullets: [
      '本素材そのもの（軽微な色変更やサイズ変更のみの加工データを含む）を再配布・転載・販売する行為（無料・有料を問わず、素材配布サイト、アイコン集、ストックフォト、テンプレート販売の主コンテンツとして再配布することを含みます）',
      '公序良俗に反するサイト・コンテンツ、アダルトサイト、違法行為・犯罪行為・詐欺・反社会的勢力に関連する媒体での利用',
      '本素材をそのまま、または本質的な特徴を維持した状態で商標登録・意匠登録・ロゴマークとしての独占的権利主張を行うこと',
      '本素材の著作権者・制作者を偽る行為、または本サイトや運営者の名誉・信用を毀損する態様での利用',
      '本サイトのサーバーや配信基盤へ過度な負荷を与える自動クローリング・スクレイピング行為',
    ],
  }),
  new LegalSection({
    id: 'copyright-disclaimer',
    heading: '第6条（著作権および免責事項）',
    paragraphs: [
      `本素材および本サイト上の文章・デザイン・プログラムの著作権は放棄しておらず、すべて運営者（${APP_CONFIG.site.operatorName}）に帰属します。`,
      '本素材および本サイトの利用によって生じたいかなる損害・トラブルについても、運営者は一切の責任を負いかねます。また、本サイトの内容や収録素材、本規約は予告なく変更・追加・削除される場合があります。',
    ],
  }),
  new LegalSection({
    id: 'individual-license',
    heading: '第7条（ライセンス外での利用相談・個別許諾）',
    paragraphs: [
      '制作ツール・テンプレート製品へのバンドル収録や、本規約の範囲を超える利用をご検討の場合は、お問い合わせ窓口より「ライセンス外での利用相談（個別許諾）」を選択のうえご連絡ください。内容を確認のうえ個別にご案内いたします。',
    ],
  }),
];

/** プライバシーポリシーの本文条項 */
export const PRIVACY_SECTIONS: readonly LegalSection[] = [
  new LegalSection({
    id: 'basic-policy',
    heading: '第1条（基本方針）',
    paragraphs: [
      `${APP_CONFIG.site.operatorName}が運営する「${APP_CONFIG.appName}」（以下「本サイト」といいます）は、利用者のプライバシーを尊重し、個人情報の保護に関する法令を遵守するとともに、適切な取り扱いと保護に努めます。`,
    ],
  }),
  new LegalSection({
    id: 'collected-info',
    heading: '第2条（収集する情報と利用目的）',
    paragraphs: [
      '本サイトでは、お問い合わせフォームのご利用時に、お名前（または団体名）、メールアドレス、お問い合わせ種別、お問い合わせ内容をご入力いただきます。',
      'ご提供いただいた個人情報は、お問い合わせへの回答、著作権・個別許諾に関するご連絡、不具合の調査および品質改善の目的にのみ利用し、これ以外の目的には利用いたしません。',
    ],
    bullets: [
      'お問い合わせに対する返信・確認連絡のため',
      'ライセンス外での利用相談（個別許諾）および著作権確認の対応のため',
      'ご報告いただいた不具合の再現確認・修正対応のため',
    ],
  }),
  new LegalSection({
    id: 'local-storage',
    heading: '第3条（ブラウザのローカルストレージ利用について）',
    paragraphs: [
      '本サイトでは、利用者の利便性向上のためにお気に入り登録したアイコン、ライト／ダークモード設定、一覧表示形式などの環境設定をブラウザ内のローカルストレージ（localStorage）に保存します。',
      'これらの設定情報はご利用端末のブラウザ内にのみ保存され、運営者のサーバーへ自動送信されることはありません。ブラウザの設定からいつでも消去できます。',
    ],
  }),
  new LegalSection({
    id: 'adsense',
    heading: '第4条（広告配信サービスについて）',
    paragraphs: [
      '本サイトでは、第三者配信の広告サービス「Google AdSense」を利用しています。広告配信事業者は、利用者の興味に応じた広告を表示するために Cookie（クッキー）を使用することがあります。',
      'Cookie を使用することで、本サイトや他サイトへの過去のアクセス情報に基づき適切な広告が表示されますが、お名前・住所・メールアドレス・電話番号などの個人を直接特定する情報は含まれません。',
      'パーソナライズ広告は、Google の「広告設定」ページより無効にすることができます。また、ブラウザ設定から Cookie を無効化することも可能です。',
    ],
  }),
  new LegalSection({
    id: 'third-party',
    heading: '第5条（個人情報の第三者提供および安全管理）',
    paragraphs: [
      '運営者は、法令に基づく場合または利用者の同意がある場合を除き、取得した個人情報を第三者へ提供いたしません。また、お問い合わせフォームの送信処理には暗号化通信（HTTPS）を使用し、不正アクセスや漏えいの防止に努めます。',
    ],
  }),
  new LegalSection({
    id: 'disclosure',
    heading: '第6条（個人情報の開示・訂正・削除およびポリシー改定）',
    paragraphs: [
      'ご本人から個人情報の開示・訂正・削除等のご請求があった場合は、ご本人確認のうえ速やかに対応いたします。',
      '本プライバシーポリシーは、法令の改正やサービス内容の変更に伴い、予告なく改定することがあります。改定後の内容は本ページに掲載した時点より効力を生じます。',
    ],
  }),
  new LegalSection({
    id: 'privacy-contact',
    heading: '第7条（お問い合わせ窓口）',
    paragraphs: [
      `本サイトのプライバシーポリシーおよび個人情報の取り扱いに関するお問い合わせは、お問い合わせ窓口またはメールアドレス（${APP_CONFIG.site.contactEmail}）までご連絡ください。`,
    ],
  }),
];

/** お問い合わせ窓口の受付種別一覧 */
export const INQUIRY_CATEGORIES: readonly InquiryCategoryDefinition[] = [
  new InquiryCategoryDefinition({
    id: 'copyright',
    label: '著作権に関する確認',
    description: '収録素材の権利関係・クレジット表記・利用可否の確認',
    mailSubjectPrefix: '著作権に関する確認',
  }),
  new InquiryCategoryDefinition({
    id: 'bug',
    label: '不具合の報告',
    description: '表示崩れ・SVG/PNG出力エラー・動作不良などのご報告',
    mailSubjectPrefix: '不具合の報告',
  }),
  new InquiryCategoryDefinition({
    id: 'license',
    label: 'ライセンス外での利用相談（個別許諾）',
    description: '再配布を含む製品組込・テンプレート収録などの個別許諾相談',
    mailSubjectPrefix: 'ライセンス外利用・個別許諾相談',
  }),
  new InquiryCategoryDefinition({
    id: 'other',
    label: 'その他のご意見・ご質問',
    description: '新アイコンのリクエストや本サイト全般に関するお問い合わせ',
    mailSubjectPrefix: 'その他のお問い合わせ',
  }),
];
