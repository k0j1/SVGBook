import { SvgAnimationProfile, SvgAnimationResolver } from '../domain/SvgAnimation';
import { GAMING_ANIMATIONS } from './animationsGaming';
import { ICONS0_BIZ_MEDIA_ANIMATIONS } from './animationsIcons0BizMedia';
import { ICONS0_CURATED_ANIMATIONS } from './animationsIcons0Curated';
import { ICONS0_LIFE_WORK_ANIMATIONS } from './animationsIcons0LifeWork';
import { ICONS0_PACK2_BIZ_MEDIA_ANIMATIONS } from './animationsIcons0Pack2BizMedia';
import { ICONS0_PACK2_LIFE_WORK_ANIMATIONS } from './animationsIcons0Pack2LifeWork';
import { ICONS0_PACK2_UI_TECH_ANIMATIONS } from './animationsIcons0Pack2UiTech';
import { ICONS0_PACK2_WORLD_GAME_ANIMATIONS } from './animationsIcons0Pack2WorldGame';
import { ICONS0_PACK3_BIZ_MEDIA_ANIMATIONS } from './animationsIcons0Pack3BizMedia';
import { ICONS0_PACK3_LIFE_WORK_ANIMATIONS } from './animationsIcons0Pack3LifeWork';
import { ICONS0_PACK3_UI_TECH_ANIMATIONS } from './animationsIcons0Pack3UiTech';
import { ICONS0_PACK3_WORLD_GAME_ANIMATIONS } from './animationsIcons0Pack3WorldGame';
import { ICONS0_PACK4_BIZ_MEDIA_ANIMATIONS } from './animationsIcons0Pack4BizMedia';
import { ICONS0_PACK4_LIFE_WORK_ANIMATIONS } from './animationsIcons0Pack4LifeWork';
import { ICONS0_PACK4_UI_TECH_ANIMATIONS } from './animationsIcons0Pack4UiTech';
import { ICONS0_PACK4_WORLD_GAME_ANIMATIONS } from './animationsIcons0Pack4WorldGame';
import { ICONS0_UI_TECH_ANIMATIONS } from './animationsIcons0UiTech';
import { ICONS0_WORLD_GAME_ANIMATIONS } from './animationsIcons0WorldGame';
import { NATURE_LIFE_ANIMATIONS } from './animationsNatureLife';
import { SOCIAL_ANIMATIONS } from './animationsSocial';
import { UI_TECH_ANIMATIONS } from './animationsUiTech';
import { WEB_STANDARD_ANIMATIONS } from './animationsWebStandard';

/**
 * 全SVGアイコンに対応する固有アニメーション定義レジストリ。
 * カテゴリー別モジュール（UI/テック・Web標準・SNS・自然/生活・ゲーム・icons0由来キュレーション）を統合し、
 * アプリ全体で共有する単一の SvgAnimationResolver インスタンスを提供する。
 */
export const SVG_ANIMATION_REGISTRY: Readonly<Record<string, SvgAnimationProfile>> = {
  ...UI_TECH_ANIMATIONS,
  ...WEB_STANDARD_ANIMATIONS,
  ...SOCIAL_ANIMATIONS,
  ...NATURE_LIFE_ANIMATIONS,
  ...GAMING_ANIMATIONS,
  ...ICONS0_CURATED_ANIMATIONS,
  ...ICONS0_UI_TECH_ANIMATIONS,
  ...ICONS0_BIZ_MEDIA_ANIMATIONS,
  ...ICONS0_LIFE_WORK_ANIMATIONS,
  ...ICONS0_WORLD_GAME_ANIMATIONS,
  ...ICONS0_PACK2_UI_TECH_ANIMATIONS,
  ...ICONS0_PACK2_BIZ_MEDIA_ANIMATIONS,
  ...ICONS0_PACK2_LIFE_WORK_ANIMATIONS,
  ...ICONS0_PACK2_WORLD_GAME_ANIMATIONS,
  ...ICONS0_PACK3_UI_TECH_ANIMATIONS,
  ...ICONS0_PACK3_BIZ_MEDIA_ANIMATIONS,
  ...ICONS0_PACK3_LIFE_WORK_ANIMATIONS,
  ...ICONS0_PACK3_WORLD_GAME_ANIMATIONS,
  ...ICONS0_PACK4_UI_TECH_ANIMATIONS,
  ...ICONS0_PACK4_BIZ_MEDIA_ANIMATIONS,
  ...ICONS0_PACK4_LIFE_WORK_ANIMATIONS,
  ...ICONS0_PACK4_WORLD_GAME_ANIMATIONS,
};

/** 全コンポーネントから共通利用するSVG固有アニメーション解決インスタンス */
export const svgAnimationResolver = new SvgAnimationResolver(SVG_ANIMATION_REGISTRY);
