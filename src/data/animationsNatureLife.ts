import { SvgAnimationProfile } from '../domain/SvgAnimation';
import {
  SvgNodeRole,
  SvgPrimitiveAttributes,
  SvgPrimitiveNode,
  SvgPrimitiveTag,
} from '../domain/SvgNode';

/** アニメーション再生中のみ追加描画するモーション効果線ノードの生成ヘルパー */
const fx = (
  tag: SvgPrimitiveTag,
  attrs: SvgPrimitiveAttributes,
  role: SvgNodeRole = 'stroke'
): SvgPrimitiveNode => new SvgPrimitiveNode(tag, attrs, role);

/**
 * 自然・天気 / 動物・生き物 / 生活・フード / 交通・マップ（計40点）
 * 各モチーフの自然な物理挙動をパーツ単位＋モーション効果線で表現した固有アニメーション定義。
 */
export const NATURE_LIFE_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // 11. 自然・天気 (nature) — 8点
  // =========================================================================
  'horizon-sunrise': new SvgAnimationProfile({
    hoverLabelJa: '地平線に接したまま太陽の輪郭が大きく膨らむ',
    clickLabelJa: '朝焼けの太陽が地平線から力強く広がる',
    clipRegion: {
      x: 0,
      y: 0,
      width: 24,
      height: 16,
      targetNodeIndices: [0, 1],
    },
    nodeMotions: {
      0: { hover: 'sunriseGrow', click: 'sunriseGrow', origin: 'bottom' },
      1: { hover: 'sunriseGrow', click: 'sunriseGrow', origin: 'bottom' },
      4: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'bottom', delay: 0 },
      5: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'bottom', delay: 1 },
      6: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'bottom', delay: 2 },
    },
  }),
  'crescent-constellation': new SvgAnimationProfile({
    hoverLabelJa: '三日月がゆらぎ星が瞬く',
    clickLabelJa: '夜空の星きらめき',
    nodeMotions: {
      0: { hover: 'seeSaw', click: 'swingOnce', origin: 'self' },
      1: { hover: 'seeSaw', click: 'swingOnce', origin: 'self' },
      2: { hover: 'sparkle', click: 'spinCwOnce', origin: 'self' },
    },
  }),
  'passing-rain': new SvgAnimationProfile({
    hoverLabelJa: '3筋の雨粒が斜めに連続落下',
    clickLabelJa: '通り雨ザーッと降下',
    nodeMotions: {
      0: { hover: 'waveSway', click: 'none' },
      1: { hover: 'rainFall', click: 'rainFall', delay: 0 },
      2: { hover: 'rainFall', click: 'rainFall', delay: 1 },
      3: { hover: 'rainFall', click: 'rainFall', delay: 2 },
    },
  }),
  'lightning-bolt': new SvgAnimationProfile({
    hoverLabelJa: '稲妻が閃光フラッシュ',
    clickLabelJa: '落雷ストライク弾み',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'sparkle', click: 'dropDown' },
      1: { hover: 'sparkle', click: 'dropDown' },
    },
  }),
  'botanical-leaf': new SvgAnimationProfile({
    hoverLabelJa: 'そよ風に揺れて若葉がさらさらとせせらぐ',
    clickLabelJa: '葉脈が伸びて心地よい風が通り抜ける',
    contentMotion: {
      hover: 'leafRustle',
      click: 'leafRustle',
      origin: 'bottomLeft',
    },
    nodeMotions: {
      2: { hover: 'none', click: 'strokeDraw' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M2.5 7.4c3-1.4 6 .8 9.7-.6' }),
        motion: { hover: 'breezeFlow', click: 'breezeFlow', delay: 0 },
        strokeScale: 0.65,
      },
      {
        node: fx('path', { d: 'M11.8 18.6c3-1.2 5.8 1 9.7-.6' }),
        motion: { hover: 'breezeFlow', click: 'breezeFlow', delay: 2 },
        strokeScale: 0.65,
      },
      {
        node: fx('path', { d: 'M15.8 12.6c2-1 4-.2 5.8-1.4' }),
        motion: { hover: 'breezeFlow', click: 'breezeFlow', delay: 1 },
        strokeScale: 0.6,
      },
    ],
  }),
  'snow-crystal': new SvgAnimationProfile({
    hoverLabelJa: '雪の結晶が優雅に回転しながら煌めく',
    clickLabelJa: '結晶360°スピン',
    contentMotion: {
      hover: 'snowSpin',
      click: 'spinCwOnce',
      origin: 'viewbox',
    },
    nodeMotions: {
      9: { hover: 'sparkle', click: 'sparkle', origin: 'viewbox' },
    },
  }),
  'alpine-peaks': new SvgAnimationProfile({
    hoverLabelJa: '雪冠ラインが煌めき山並み浮上',
    clickLabelJa: '稜線を描き直す',
    nodeMotions: {
      1: { hover: 'none', click: 'strokeDraw' },
      2: { hover: 'sparkle', click: 'strokeDraw', delay: 1 },
    },
  }),
  'tidal-waves': new SvgAnimationProfile({
    hoverLabelJa: '3条の波が位相差でゆらめく',
    clickLabelJa: '満ち引き波紋リプル',
    nodeMotions: {
      0: { hover: 'waveSway', click: 'strokeDraw', delay: 0 },
      1: { hover: 'waveSway', click: 'strokeDraw', delay: 1 },
      2: { hover: 'waveSway', click: 'strokeDraw', delay: 2 },
    },
  }),

  // =========================================================================
  // 12. 動物・生き物 (creatures) — 17点（生体力学モーション＆効果線対応）
  // =========================================================================
  'wise-owl': new SvgAnimationProfile({
    hoverLabelJa: '両目が瞬き柔らかな鳴き声弧が広がる',
    clickLabelJa: '首をかしげて観察',
    clickId: 'ring',
    nodeMotions: {
      2: { hover: 'blink', click: 'blink', origin: 'self' },
      3: { hover: 'blink', click: 'blink', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M3.4 7.8c-.9 1.4-.9 3.1 0 4.5' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 0 },
      },
      {
        node: fx('path', { d: 'M20.6 7.8c.9 1.4.9 3.1 0 4.5' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 1 },
      },
    ],
  }),
  'gliding-whale': new SvgAnimationProfile({
    hoverLabelJa: '潮吹きしぶきと水面波紋が出現し泳ぐ',
    clickLabelJa: 'クジラが海面を滑空',
    clickId: 'launch',
    nodeMotions: {
      0: { hover: 'waveSway', click: 'none' },
      1: { hover: 'waveSway', click: 'none' },
      3: { hover: 'steamRise', click: 'liftUp', delay: 0 },
      4: { hover: 'steamRise', click: 'liftUp', delay: 1 },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M6.6 2.8l-.9-1' }),
        motion: { hover: 'motionSplashUp', click: 'motionSplashUp', delay: 0 },
      },
      {
        node: fx('path', { d: 'M13.4 2.8l.9-1' }),
        motion: { hover: 'motionSplashUp', click: 'motionSplashUp', delay: 1 },
      },
      {
        node: fx('path', { d: 'M4.2 20.6c2.6.7 5.2.7 7.8 0 2.6-.7 5.2-.7 7.8 0' }),
        motion: { hover: 'motionTrailLeft', click: 'motionTrailLeft', delay: 0 },
      },
    ],
  }),
  'monarch-butterfly': new SvgAnimationProfile({
    hoverLabelJa: '羽ばたきに合わせて風切り残像弧が描画',
    clickLabelJa: '蝶が風を切って軽やかに飛び立つ',
    clickId: 'launch',
    nodeMotions: {
      1: { hover: 'flapLeft', click: 'flapLeft', origin: 'right' },
      2: { hover: 'flapRight', click: 'flapRight', origin: 'left' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M2.3 5.5c-1.1 1.7-1.2 3.7-.3 5.4' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 0 },
      },
      {
        node: fx('path', { d: 'M2.6 13.5c-.9 1.5-.8 3.2.2 4.6' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 1 },
      },
      {
        node: fx('path', { d: 'M21.7 5.5c1.1 1.7 1.2 3.7.3 5.4' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 0 },
      },
      {
        node: fx('path', { d: 'M21.4 13.5c.9 1.5.8 3.2-.2 4.6' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 1 },
      },
    ],
  }),
  'seated-cat': new SvgAnimationProfile({
    hoverLabelJa: '尻尾の動き弧が浮かびご機嫌に揺れる',
    clickLabelJa: '猫が軽やかに背伸び弾み',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'swing', click: 'swingOnce', origin: 'left' },
      2: { hover: 'blink', click: 'blink', origin: 'self' },
      3: { hover: 'blink', click: 'blink', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M21.8 12.6c.7 1.2.8 2.6.2 3.9' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 0 },
      },
      {
        node: fx('path', { d: 'M22.7 13.5c.4.9.5 1.9.1 2.8' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 2 },
      },
    ],
  }),
  'shell-turtle': new SvgAnimationProfile({
    hoverLabelJa: 'ヒレが水をかき波紋軌跡が浮かび上がる',
    clickLabelJa: 'ウミガメゆったり推進',
    hoverId: 'float',
    clickId: 'launch',
    nodeMotions: {
      2: { hover: 'flapLeft', click: 'flapRight', origin: 'self' },
      3: { hover: 'sparkle', click: 'spinCwOnce', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M2.6 10.6c.4 1.3 1.2 2.3 2.3 3' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 0 },
      },
      {
        node: fx('path', { d: 'M21.4 10.6c-.4 1.3-1.2 2.3-2.3 3' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 0 },
      },
      {
        node: fx('path', { d: 'M8.8 20.6c2 .8 4.4.8 6.4 0' }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self', delay: 1 },
      },
    ],
  }),
  'solid-pawprint': new SvgAnimationProfile({
    hoverLabelJa: '4つの指球が順に弾みスタンプ線がはじける',
    clickLabelJa: '肉球ぽんっとスタンプ押印',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dotHop', click: 'dotHop', delay: 0 },
      1: { hover: 'dotHop', click: 'dotHop', delay: 1 },
      2: { hover: 'dotHop', click: 'dotHop', delay: 2 },
      3: { hover: 'dotHop', click: 'dotHop', delay: 3 },
      4: { hover: 'pawSquish', click: 'pawSquish', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M3.4 7.4L2 6.4' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 0 },
      },
      {
        node: fx('path', { d: 'M20.6 7.4L22 6.4' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 1 },
      },
      {
        node: fx('path', { d: 'M5.2 19l-1.4 1' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 2 },
      },
      {
        node: fx('path', { d: 'M18.8 19l1.4 1' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 3 },
      },
    ],
  }),
  'african-elephant': new SvgAnimationProfile({
    hoverLabelJa: '長い鼻のみを優雅に上げて下ろす',
    clickLabelJa: '鼻を高く掲げてゆっくり下ろす',
    nodeMotions: {
      3: { hover: 'elephantTrunk', click: 'elephantTrunk', origin: 'topLeft' },
    },
  }),
  'galloping-horse': new SvgAnimationProfile({
    hoverLabelJa: '駿馬が左画面外から四肢を躍動させて駆け抜け右外へ消える',
    clickLabelJa: '駿馬が左から右へ画面外まで全力疾走',
    contentMotion: {
      hover: 'horseGallopThrough',
      click: 'horseGallopThrough',
      origin: 'viewbox',
    },
    nodeMotions: {
      3: { hover: 'waveSway', click: 'waveSway', origin: 'right' },
      5: { hover: 'gallopFront', click: 'gallopFront', origin: 'top', delay: 0 },
      6: { hover: 'gallopFront', click: 'gallopFront', origin: 'top', delay: 2 },
      7: { hover: 'gallopHind', click: 'gallopHind', origin: 'top', delay: 0 },
      8: { hover: 'gallopHind', click: 'gallopHind', origin: 'top', delay: 2 },
      9: { hover: 'waveSway', click: 'waveSway', origin: 'right' },
    },
  }),
  'leaping-dolphin': new SvgAnimationProfile({
    hoverLabelJa: '海から顔を出して沈み、大ジャンプのあと頭から水面へ飛び込む',
    clickLabelJa: '海面下へ潜って高く跳び頭から綺麗にダイブ',
    clipRegion: {
      x: 0,
      y: 0,
      width: 24,
      height: 19.7,
      targetNodeIndices: [0, 1, 2, 3, 4],
    },
    nodeMotions: {
      0: { hover: 'dolphinLeap', click: 'dolphinLeap', origin: 'viewbox' },
      1: { hover: 'dolphinLeap', click: 'dolphinLeap', origin: 'viewbox' },
      2: { hover: 'dolphinLeap', click: 'dolphinLeap', origin: 'viewbox' },
      3: { hover: 'dolphinLeap', click: 'dolphinLeap', origin: 'viewbox' },
      4: { hover: 'dolphinLeap', click: 'dolphinLeap', origin: 'viewbox' },
      5: { hover: 'waveSway', click: 'waveSway' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M5.2 18.4l-1.5-1.7' }),
        motion: { hover: 'motionSplashUp', click: 'motionSplashUp', delay: 0 },
      },
      {
        node: fx('path', { d: 'M18.8 18.2l1.6-1.7' }),
        motion: { hover: 'motionSplashUp', click: 'motionSplashUp', delay: 2 },
      },
      {
        node: fx('path', { d: 'M17.2 17.8l-.6-1.8' }),
        motion: { hover: 'motionSplashUp', click: 'motionSplashUp', delay: 3 },
      },
    ],
  }),
  'soaring-eagle': new SvgAnimationProfile({
    hoverLabelJa: '深い翼の打ち下ろしに連動し胴体が浮き上がる飛翔',
    clickLabelJa: '大空へ力強く羽ばたき上昇',
    clickId: 'launch',
    nodeMotions: {
      0: { hover: 'eagleWingLeft', click: 'eagleWingLeft', origin: 'right' },
      1: { hover: 'eagleWingLeft', click: 'eagleWingLeft', origin: 'right' },
      2: { hover: 'eagleWingRight', click: 'eagleWingRight', origin: 'left' },
      3: { hover: 'eagleWingRight', click: 'eagleWingRight', origin: 'left' },
      4: { hover: 'eagleBodyLift', click: 'eagleBodyLift' },
      5: { hover: 'eagleBodyLift', click: 'eagleBodyLift', origin: 'top' },
      6: { hover: 'eagleBodyLift', click: 'eagleBodyLift', origin: 'top' },
      7: { hover: 'eagleBodyLift', click: 'eagleBodyLift' },
    },
  }),
  'forest-stag': new SvgAnimationProfile({
    hoverLabelJa: '角を凛と巡らせ四肢で軽やかに森を跳ねる',
    clickLabelJa: '牡鹿が森の梢へ優雅に跳躍',
    hoverId: 'stagBound',
    clickId: 'launch',
    nodeMotions: {
      2: { hover: 'stagAntler', click: 'liftUp', origin: 'bottom' },
      3: { hover: 'stagAntler', click: 'liftUp', origin: 'bottom', delay: 1 },
      4: { hover: 'gallopFront', click: 'gallopFront', origin: 'top' },
      5: { hover: 'gallopHind', click: 'gallopHind', origin: 'top' },
      6: { hover: 'swing', click: 'swingOnce', origin: 'right' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M11.6 3.5c-.6.8-.9 1.7-.9 2.6' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 0 },
      },
      {
        node: fx('path', { d: 'M21.4 3.8c.6.8.9 1.7.9 2.6' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 1 },
      },
    ],
  }),
  'savanna-giraffe': new SvgAnimationProfile({
    hoverLabelJa: '長い首と尻尾が優雅に揺れそよ風線が舞う',
    clickLabelJa: 'サバンナをゆったり闊歩',
    hoverId: 'float',
    clickId: 'driveThroughRight',
    nodeMotions: {
      2: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
      8: { hover: 'swing', click: 'swingOnce', origin: 'top' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M20.3 4.6c.8-.3 1.5-.1 2 .5' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 0 },
      },
      {
        node: fx('path', { d: 'M20.6 7.6c.7.2 1.3.7 1.6 1.4' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 1 },
      },
    ],
  }),
  'swimming-koi': new SvgAnimationProfile({
    hoverLabelJa: '紅白の錦鯉が左枠外から尾びれを振って泳ぎ現れ右へ抜ける',
    clickLabelJa: '紅白の錦鯉が尾びれを振って悠々と泳ぎ抜ける',
    contentMotion: {
      hover: 'koiSwimThrough',
      click: 'koiSwimThrough',
      origin: 'viewbox',
    },
    nodeMotions: {
      4: { hover: 'koiTailWag', click: 'koiTailWag', origin: 'right' },
      5: { hover: 'koiTailWag', click: 'koiTailWag', origin: 'right' },
      12: { hover: 'koiFinLeft', click: 'koiFinLeft', origin: 'top' },
      13: { hover: 'koiFinLeft', click: 'koiFinLeft', origin: 'top' },
    },
  }),
  'emperor-penguin': new SvgAnimationProfile({
    hoverLabelJa: '左右に重心移動しフリッパーでバランスを取るよちよち歩き',
    clickLabelJa: 'ペンギンが氷上でぴょんと跳ねる',
    hoverId: 'penguinWaddle',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'penguinFlipperL', click: 'flapLeft', origin: 'right' },
      4: { hover: 'penguinFlipperR', click: 'flapRight', origin: 'left' },
      5: { hover: 'liftUpLoop', click: 'liftUp' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M4.1 12.2c-.5 1.3-.5 2.7 0 4' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 0 },
      },
      {
        node: fx('path', { d: 'M19.9 12.2c.5 1.3.5 2.7 0 4' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 2 },
      },
    ],
  }),
  'cat-paw-knead': new SvgAnimationProfile({
    hoverLabelJa: 'ぷにぷにふみふみと可愛い爪が出入り',
    clickLabelJa: '猫パンチふみふみポップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'pawSquish', click: 'pawSquish', origin: 'self' },
      1: { hover: 'dotHop', click: 'dotHop', delay: 0 },
      2: { hover: 'dotHop', click: 'dotHop', delay: 1 },
      3: { hover: 'dotHop', click: 'dotHop', delay: 2 },
      4: { hover: 'dotHop', click: 'dotHop', delay: 3 },
      5: { hover: 'clawPeek', click: 'clawPeek', origin: 'bottom', delay: 0 },
      6: { hover: 'clawPeek', click: 'clawPeek', origin: 'bottom', delay: 1 },
      7: { hover: 'clawPeek', click: 'clawPeek', origin: 'bottom', delay: 2 },
      8: { hover: 'clawPeek', click: 'clawPeek', origin: 'bottom', delay: 3 },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M2.8 11.4c-.5 1.4-.4 2.8.3 4' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 0 },
      },
      {
        node: fx('path', { d: 'M21.2 11.4c.5 1.4.4 2.8-.3 4' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 1 },
      },
    ],
  }),
  'dog-paw-duotone': new SvgAnimationProfile({
    hoverLabelJa: '元気にぽんっとお手スタンプと衝撃波線',
    clickLabelJa: '犬の肉球スタンプ弾み',
    hoverId: 'pawStamp',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'pawSquish', click: 'pawSquish', origin: 'self' },
      1: { hover: 'pawSquish', click: 'pawSquish', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M3.2 8.2L1.8 7' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 0 },
      },
      {
        node: fx('path', { d: 'M20.8 8.2L22.2 7' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 0 },
      },
      {
        node: fx('path', { d: 'M6 21.4c3.6 1 8.4 1 12 0' }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self', delay: 1 },
      },
    ],
  }),
  'paw-trail-steps': new SvgAnimationProfile({
    hoverLabelJa: '左右の足跡がてくてく交互に踏み出す',
    clickLabelJa: '軽やかに一歩前へ進む',
    clickId: 'launch',
    nodeMotions: {
      0: { hover: 'pawStepA', click: 'pawStepA', origin: 'self' },
      1: { hover: 'pawStepA', click: 'pawStepA', origin: 'self' },
      2: { hover: 'pawStepA', click: 'pawStepA', origin: 'self' },
      3: { hover: 'pawStepA', click: 'pawStepA', origin: 'self' },
      4: { hover: 'pawStepA', click: 'pawStepA', origin: 'self' },
      5: { hover: 'pawStepB', click: 'pawStepB', origin: 'self' },
      6: { hover: 'pawStepB', click: 'pawStepB', origin: 'self' },
      7: { hover: 'pawStepB', click: 'pawStepB', origin: 'self' },
      8: { hover: 'pawStepB', click: 'pawStepB', origin: 'self' },
      9: { hover: 'pawStepB', click: 'pawStepB', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M3.4 18.6c.4.8 1.1 1.4 2 1.8' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft', delay: 0 },
      },
      {
        node: fx('path', { d: 'M20.6 9.4c-.3.9-.9 1.6-1.7 2.1' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight', delay: 2 },
      },
    ],
  }),

  // =========================================================================
  // 13. 生活・フード (lifestyle) — 8点
  // =========================================================================
  'steaming-coffee': new SvgAnimationProfile({
    hoverLabelJa: '2筋の珈琲湯気がゆらり上昇',
    clickLabelJa: 'マグカップ温かく弾む',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'steamRise', click: 'steamRise' },
    },
  }),
  'matcha-bowl': new SvgAnimationProfile({
    hoverLabelJa: '茶碗から香りが静かに立ち上る',
    clickLabelJa: '一服のやさしい揺らぎ',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'steamRise', click: 'steamRise' },
    },
  }),
  'reading-lamp': new SvgAnimationProfile({
    hoverLabelJa: 'シェードが温かく発光し机へ光が広がる',
    clickLabelJa: '引き紐を引いて明るく点灯フラッシュ',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      4: { hover: 'swing', click: 'dropDown', origin: 'top' },
    },
    overlayNodes: [
      {
        node: fx('polygon', { points: '5.2 12.3 18.8 12.3 21.4 19.4 2.6 19.4', opacity: 0.22 }, 'duotoneFill'),
        motion: { hover: 'lampBeam', click: 'lampBeam', origin: 'top' },
      },
      {
        node: fx('line', { x1: 6.4, y1: 13.6, x2: 4.3, y2: 17.8 }),
        motion: { hover: 'lampBeam', click: 'lampBeam', origin: 'top', delay: 0 },
      },
      {
        node: fx('line', { x1: 9.5, y1: 13.8, x2: 8.4, y2: 17.6 }),
        motion: { hover: 'lampBeam', click: 'lampBeam', origin: 'top', delay: 1 },
      },
      {
        node: fx('line', { x1: 17.6, y1: 13.6, x2: 19.7, y2: 17.8 }),
        motion: { hover: 'lampBeam', click: 'lampBeam', origin: 'top', delay: 0 },
      },
      {
        node: fx('line', { x1: 12, y1: 2.9, x2: 12, y2: 1.4 }),
        motion: { hover: 'lampGlow', click: 'lampGlow', origin: 'bottom', delay: 1 },
      },
      {
        node: fx('line', { x1: 6.2, y1: 3.7, x2: 4.8, y2: 2.4 }),
        motion: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 1 },
      },
      {
        node: fx('line', { x1: 17.8, y1: 3.7, x2: 19.2, y2: 2.4 }),
        motion: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 1 },
      },
    ],
  }),
  'hourglass-time': new SvgAnimationProfile({
    hoverLabelJa: '下部の砂面がわずかに溜まる',
    clickLabelJa: '砂時計が180°反転',
    clickId: 'flip180',
    nodeMotions: {
      4: { hover: 'growY', click: 'none', origin: 'bottom' },
    },
  }),
  'potted-botanical': new SvgAnimationProfile({
    hoverLabelJa: '鉢植えの左右若葉が風にそよぐ',
    clickLabelJa: 'ボタニカル元気よく成長',
    nodeMotions: {
      3: { hover: 'flapLeft', click: 'liftUp', origin: 'right' },
      4: { hover: 'flapRight', click: 'liftUp', origin: 'left' },
    },
  }),
  'vintage-key': new SvgAnimationProfile({
    hoverLabelJa: '鍵がドアを開けるように回転',
    clickLabelJa: '解錠ひねりスナップ',
    nodeMotions: {
      0: { hover: 'keyTurn', click: 'spinCwOnce', origin: 'self' },
      2: { hover: 'keyTurn', click: 'slideRight', origin: 'left' },
      3: { hover: 'keyTurn', click: 'slideRight', origin: 'left' },
      4: { hover: 'keyTurn', click: 'slideRight', origin: 'left' },
    },
  }),
  'travel-trunk': new SvgAnimationProfile({
    hoverLabelJa: 'トランクの持ち手が旅支度バウンス',
    clickLabelJa: '旅行出発ポップ',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'liftUpLoop', click: 'liftUp' },
    },
  }),
  'solid-heart-crest': new SvgAnimationProfile({
    hoverLabelJa: '二段鼓動に合わせて波動リングと放射線が弾ける',
    clickLabelJa: 'ハートが大きく弾み鼓動ラインが広がる',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'none', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: fx('path', {
          d: 'M12 20.2C7.2 16.8 3.5 13.6 3.5 9.3a4.6 4.6 0 0 1 8.5-2.4 4.6 4.6 0 0 1 8.5 2.4c0 4.3-3.7 7.5-8.5 10.9Z',
        }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'viewbox', delay: 0 },
        strokeScale: 0.65,
      },
      {
        node: fx('path', { d: 'M4.5 4.4L3 2.9' }),
        motion: { hover: 'heartRay', click: 'heartRay', origin: 'viewbox', delay: 0 },
      },
      {
        node: fx('path', { d: 'M19.5 4.4L21 2.9' }),
        motion: { hover: 'heartRay', click: 'heartRay', origin: 'viewbox', delay: 0 },
      },
      {
        node: fx('path', { d: 'M2.3 9.4L.9 9' }),
        motion: { hover: 'heartRay', click: 'heartRay', origin: 'viewbox', delay: 1 },
      },
      {
        node: fx('path', { d: 'M21.7 9.4L23.1 9' }),
        motion: { hover: 'heartRay', click: 'heartRay', origin: 'viewbox', delay: 1 },
      },
      {
        node: fx('path', { d: 'M4.8 16.4l-1.5 1.1' }),
        motion: { hover: 'heartRay', click: 'heartRay', origin: 'viewbox', delay: 2 },
      },
      {
        node: fx('path', { d: 'M19.2 16.4l1.5 1.1' }),
        motion: { hover: 'heartRay', click: 'heartRay', origin: 'viewbox', delay: 2 },
      },
    ],
  }),

  // =========================================================================
  // 14. 交通・マップ (mobility) — 8点（スムーズに進行・交通が流れる演出）
  // =========================================================================
  'bullet-train': new SvgAnimationProfile({
    hoverLabelJa: '線路が流れ列車が前へ進む',
    clickLabelJa: '高速列車が滑らかに通過',
    hoverId: 'trainCruise',
    clickId: 'expressSurge',
    nodeMotions: {
      3: { hover: 'sparkle', click: 'sparkle', delay: 0 },
      4: { hover: 'sparkle', click: 'sparkle', delay: 1 },
      5: { hover: 'railFlow', click: 'railFlow', delay: 0 },
      6: { hover: 'railFlow', click: 'railFlow', delay: 1 },
    },
  }),
  'paper-glider': new SvgAnimationProfile({
    hoverLabelJa: '気流に乗って右上へ滑らかに滑空',
    clickLabelJa: 'ルートを滑らかに飛び抜ける',
    hoverId: 'glideNe',
    clickId: 'flyThroughNe',
    nodeMotions: {
      2: { hover: 'trafficFlow', click: 'strokeDraw' },
    },
  }),
  'folded-map': new SvgAnimationProfile({
    hoverLabelJa: '地図が滑らかに流れルートを案内',
    clickLabelJa: '次区間へスムーズに遷移',
    hoverId: 'mapPan',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'none', click: 'strokeDraw' },
      1: { hover: 'trafficFlow', click: 'strokeDraw', delay: 0 },
      2: { hover: 'trafficFlow', click: 'strokeDraw', delay: 2 },
    },
  }),
  'city-bicycle': new SvgAnimationProfile({
    hoverLabelJa: '車輪が回りスピード線を引き前へ走行',
    clickLabelJa: '軽快に走り抜けるサイクル移動',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      1: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('line', { x1: 1.4, y1: 12.2, x2: 4.2, y2: 12.2 }),
        motion: { hover: 'motionTrailLeft', click: 'motionTrailLeft', delay: 0 },
      },
      {
        node: fx('line', { x1: 1, y1: 15.8, x2: 3.1, y2: 15.8 }),
        motion: { hover: 'motionTrailLeft', click: 'motionTrailLeft', delay: 1 },
      },
    ],
  }),
  'harbor-sailboat': new SvgAnimationProfile({
    hoverLabelJa: '風を受け波間を前へ滑らか航行',
    clickLabelJa: '帆を張りスムーズに出航通過',
    hoverId: 'sailCruise',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'flapRight', click: 'flapRight', origin: 'left' },
      1: { hover: 'flapRight', click: 'flapRight', origin: 'left' },
      2: { hover: 'flapLeft', click: 'flapLeft', origin: 'right', delay: 1 },
    },
  }),
  'orbital-rocket': new SvgAnimationProfile({
    hoverLabelJa: '噴射を引き軌道上を滑らか推進',
    clickLabelJa: '軌道へスムーズに飛び抜ける',
    hoverId: 'glideNe',
    clickId: 'flyThroughNe',
    nodeMotions: {
      2: { hover: 'beaconPulse', click: 'sparkle', origin: 'self' },
      3: { hover: 'exhaustStream', click: 'exhaustStream' },
    },
  }),
  'waypoint-route': new SvgAnimationProfile({
    hoverLabelJa: '出発から目的地へ交通ラインが流れる',
    clickLabelJa: 'S字ルートをスムーズに経路描画',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
      2: { hover: 'trafficFlow', click: 'strokeDraw', delay: 1 },
    },
  }),
  'solid-location-pin': new SvgAnimationProfile({
    hoverLabelJa: 'GPSビーコンが脈動しルート誘導',
    clickLabelJa: '目的地へスムーズに着地案内',
    hoverId: 'float',
    clickId: 'pinGuideDrop',
    nodeMotions: {
      1: { hover: 'trafficFlow', click: 'none' },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
    },
  }),
};
