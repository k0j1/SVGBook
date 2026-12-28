import { SvgIconAsset } from '../domain/SvgIconAsset';
import { GAMING_SVG_COLLECTION } from './collectionGaming';
import { ICONS0_BIZ_MEDIA_SVG_COLLECTION } from './collectionIcons0BizMedia';
import { ICONS0_CURATED_SVG_COLLECTION } from './collectionIcons0Curated';
import { ICONS0_LIFE_WORK_SVG_COLLECTION } from './collectionIcons0LifeWork';
import { ICONS0_PACK2_BIZ_MEDIA_SVG_COLLECTION } from './collectionIcons0Pack2BizMedia';
import { ICONS0_PACK2_LIFE_WORK_SVG_COLLECTION } from './collectionIcons0Pack2LifeWork';
import { ICONS0_PACK2_UI_TECH_SVG_COLLECTION } from './collectionIcons0Pack2UiTech';
import { ICONS0_PACK2_WORLD_GAME_SVG_COLLECTION } from './collectionIcons0Pack2WorldGame';
import { ICONS0_PACK3_BIZ_MEDIA_SVG_COLLECTION } from './collectionIcons0Pack3BizMedia';
import { ICONS0_PACK3_LIFE_WORK_SVG_COLLECTION } from './collectionIcons0Pack3LifeWork';
import { ICONS0_PACK3_UI_TECH_SVG_COLLECTION } from './collectionIcons0Pack3UiTech';
import { ICONS0_PACK3_WORLD_GAME_SVG_COLLECTION } from './collectionIcons0Pack3WorldGame';
import { ICONS0_PACK4_BIZ_MEDIA_SVG_COLLECTION } from './collectionIcons0Pack4BizMedia';
import { ICONS0_PACK4_LIFE_WORK_SVG_COLLECTION } from './collectionIcons0Pack4LifeWork';
import { ICONS0_PACK4_UI_TECH_SVG_COLLECTION } from './collectionIcons0Pack4UiTech';
import { ICONS0_PACK4_WORLD_GAME_SVG_COLLECTION } from './collectionIcons0Pack4WorldGame';
import { ICONS0_UI_TECH_SVG_COLLECTION } from './collectionIcons0UiTech';
import { ICONS0_WORLD_GAME_SVG_COLLECTION } from './collectionIcons0WorldGame';
import { NATURE_LIFE_SVG_COLLECTION } from './collectionNatureLife';
import { SOCIAL_SVG_COLLECTION } from './collectionSocial';
import { UI_TECH_SVG_COLLECTION } from './collectionUiTech';
import { WEB_STANDARD_SVG_COLLECTION } from './collectionWebStandard';

/**
 * 全カテゴリー（16カテゴリー・合計1000点）を統合したSVGコレクション。
 */
export const SVG_COLLECTION: readonly SvgIconAsset[] = [
  ...UI_TECH_SVG_COLLECTION,
  ...WEB_STANDARD_SVG_COLLECTION,
  ...SOCIAL_SVG_COLLECTION,
  ...NATURE_LIFE_SVG_COLLECTION,
  ...GAMING_SVG_COLLECTION,
  ...ICONS0_CURATED_SVG_COLLECTION,
  ...ICONS0_UI_TECH_SVG_COLLECTION,
  ...ICONS0_BIZ_MEDIA_SVG_COLLECTION,
  ...ICONS0_LIFE_WORK_SVG_COLLECTION,
  ...ICONS0_WORLD_GAME_SVG_COLLECTION,
  ...ICONS0_PACK2_UI_TECH_SVG_COLLECTION,
  ...ICONS0_PACK2_BIZ_MEDIA_SVG_COLLECTION,
  ...ICONS0_PACK2_LIFE_WORK_SVG_COLLECTION,
  ...ICONS0_PACK2_WORLD_GAME_SVG_COLLECTION,
  ...ICONS0_PACK3_UI_TECH_SVG_COLLECTION,
  ...ICONS0_PACK3_BIZ_MEDIA_SVG_COLLECTION,
  ...ICONS0_PACK3_LIFE_WORK_SVG_COLLECTION,
  ...ICONS0_PACK3_WORLD_GAME_SVG_COLLECTION,
  ...ICONS0_PACK4_UI_TECH_SVG_COLLECTION,
  ...ICONS0_PACK4_BIZ_MEDIA_SVG_COLLECTION,
  ...ICONS0_PACK4_LIFE_WORK_SVG_COLLECTION,
  ...ICONS0_PACK4_WORLD_GAME_SVG_COLLECTION,
];
