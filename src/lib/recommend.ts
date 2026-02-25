import { WEAPONS, type Weapon } from "./weapons";

// =============================================================================
// XP上位・大会メタ基準のブキ個別ティア (gamewith Tier表 + 競技シーン分析)
// Tier 1 = 環境最上位, Tier 2 = 準上位, Tier 3 = 上位, Tier 4 = 中堅
// =============================================================================
const WEAPON_TIER: Record<string, number> = {
  // Tier 1 — 環境トップ (gamewith Tier1)
  "スプラシューター": 10, "スプラマニューバー": 10, "バケットスロッシャー": 10,
  "プライムシューター": 10, ".52ガロン": 10, "シャープマーカー": 10, "S-BLAST91": 10,
  // Tier 2 — 準上位 (gamewith Tier2)
  "スプラローラー": 8, "N-ZAP85": 8, "プライムシューターコラボ": 8,
  "Rブラスターエリートデコ": 8, ".96ガロンデコ": 8, "ジムワイパー": 8,
  "R-PEN/5H": 8, "ジムワイパー・ヒュー": 8, "デンタルワイパーミント": 8,
  "ジムワイパー封": 8, "スプラマニューバー耀": 8,
  // Tier 3 — 上位 (gamewith Tier3)
  "カーボンローラーデコ": 6, "デュアルスイーパー": 6, "ボトルガイザー": 6,
  "リッター4K": 6, "クーゲルシュライバー": 6, "ノーチラス47": 6,
  "リッター4Kカスタム": 6, "シャープマーカーネオ": 6, "イグザミナー": 6,
  "イグザミナー・ヒュー": 6, "プライムシューターFRZN": 6, "スプラスピナーPYTN": 6,
  "RブラスターエリートWNTR": 6, "スプラシューター煌": 6, "L3リールガン箔": 6,
  // Tier 4 — 中堅 (gamewith Tier4)
  "スプラシューターコラボ": 4, "パブロ・ヒュー": 4, "ロングブラスター": 4,
  "クアッドホッパーブラック": 4, "ヒッセン・ヒュー": 4, "ロングブラスターカスタム": 4,
  "スクリュースロッシャーネオ": 4, "スプラスピナー": 4, "スパッタリー・ヒュー": 4,
  "ドライブワイパー": 4, "ジェットスイーパーCOBR": 4, ".96ガロン爪": 4,
  "モップリン角": 4, "ハイドラント圧": 4, "トライストリンガー燈": 4,
  // その他の使われるブキ
  "わかばシューター": 5, "プロモデラーMG": 3, "プロモデラーRG": 3,
  "ボールドマーカー": 3, "N-ZAP89": 4, "スプラチャージャー": 5,
  "スプラスコープ": 5, "ハイドラント": 5, "L3リールガン": 4,
  "ホクサイ": 3, "スクリュースロッシャー": 4, "ケルビン525": 4,
  "ガエンFF": 3, "ガエンFFカスタム": 4, "パラシェルター": 3,
  "トライストリンガー": 3, "LACT-450": 3, "ドライブワイパーデコ": 3,
};

// =============================================================================
// ルール別のブキ個別ボーナス (XP上位の使用率・勝率ベース)
// =============================================================================
const RULE_WEAPON_BONUS: Record<string, Record<string, number>> = {
  ナワバリバトル: {
    "わかばシューター": 6, "プロモデラーMG": 5, "N-ZAP85": 5,
    "スプラシューターコラボ": 4, "プロモデラーRG": 4, "ボトルガイザー": 3,
    ".52ガロン": 4, "シャープマーカー": 4, "スプラシューター": 3,
  },
  ガチエリア: {
    ".52ガロン": 6, "シャープマーカー": 6, "N-ZAP85": 5,
    "スプラシューターコラボ": 4, "デュアルスイーパー": 4, "ハイドラント": 5,
    "バレルスピナー": 3, "スプラシューター": 4, "プライムシューター": 4,
    "バケットスロッシャー": 5, "ノーチラス47": 4, "スクリュースロッシャー": 4,
  },
  ガチヤグラ: {
    "バケットスロッシャー": 6, ".52ガロン": 5, "スプラローラー": 5,
    "ホットブラスター": 4, "ロングブラスター": 5, "ジムワイパー": 5,
    "スプラチャージャー": 4, "ボールドマーカー": 3, "パラシェルター": 4,
    "S-BLAST91": 4, "ノヴァブラスター": 3, "スプラマニューバー": 4,
  },
  ガチホコバトル: {
    "わかばシューター": 5, ".52ガロン": 6, "スプラシューターコラボ": 5,
    "N-ZAP85": 5, "スプラシューター": 5, "プライムシューター": 4,
    "ロングブラスター": 4, "スプラチャージャー": 4, "リッター4K": 4,
    "スプラマニューバー": 5, "ボトルガイザー": 3,
  },
  ガチアサリ: {
    "わかばシューター": 6, "N-ZAP85": 6, ".52ガロン": 5,
    "スプラマニューバー": 5, "ボールドマーカー": 4, "デュアルスイーパー": 4,
    "スパッタリー": 3, "パブロ・ヒュー": 4, "スプラシューター": 4,
    "スプラローラー": 3,
  },
};

// =============================================================================
// ルール別カテゴリ適性・サブ・スペシャル評価
// =============================================================================
const RULE_WEIGHTS: Record<string, {
  categories: Record<string, number>;
  specials: Record<string, number>;
  subs: Record<string, number>;
}> = {
  ナワバリバトル: {
    categories: { シューター: 4, フデ: 3, ローラー: 2, マニューバー: 2, スロッシャー: 2, ワイパー: 2, スピナー: 2, ブラスター: 1, シェルター: 1, チャージャー: 0, ストリンガー: 1 },
    specials: {
      アメフラシ: 4, ナイスダマ: 3, "メガホンレーザー5.1ch": 3, トリプルトルネード: 3,
      ウルトラショット: 2, マルチミサイル: 2, スミナガシート: 3, カニタンク: 2,
      グレートバリア: 2, ジェットパック: 2, サメライド: 1, デコイチラシ: 1,
      ホップソナー: 2, エナジースタンド: 2, キューインキ: 1, ウルトラハンコ: 1,
      ウルトラチャクチ: 1, テイオウイカ: 1, ショクワンダー: 1,
    },
    subs: {
      スプリンクラー: 4, カーリングボム: 3, タンサンボム: 3,
      スプラッシュボム: 2, キューバンボム: 2, クイックボム: 2,
      トーピード: 1, ロボットボム: 1, ポイントセンサー: 1,
      ラインマーカー: 2, ジャンプビーコン: 1, トラップ: 1,
      スプラッシュシールド: 1, ポイズンミスト: 1,
    },
  },
  ガチエリア: {
    categories: { シューター: 4, スピナー: 4, スロッシャー: 3, マニューバー: 3, ワイパー: 3, ブラスター: 2, チャージャー: 2, ストリンガー: 2, ローラー: 1, フデ: 1, シェルター: 1 },
    specials: {
      ナイスダマ: 4, アメフラシ: 4, カニタンク: 4, "メガホンレーザー5.1ch": 4,
      ウルトラショット: 3, トリプルトルネード: 3, ホップソナー: 3,
      マルチミサイル: 2, スミナガシート: 2, ジェットパック: 2,
      キューインキ: 2, エナジースタンド: 2, ウルトラチャクチ: 2,
      テイオウイカ: 1, グレートバリア: 1, サメライド: 1,
      ウルトラハンコ: 1, ショクワンダー: 1, デコイチラシ: 1,
    },
    subs: {
      スプラッシュボム: 4, キューバンボム: 4, タンサンボム: 3,
      スプリンクラー: 3, ラインマーカー: 3, クイックボム: 2,
      ポイントセンサー: 2, トーピード: 2, ロボットボム: 1,
      トラップ: 2, ジャンプビーコン: 1, カーリングボム: 1,
      スプラッシュシールド: 2, ポイズンミスト: 1,
    },
  },
  ガチヤグラ: {
    categories: { ブラスター: 4, スロッシャー: 4, シェルター: 3, ワイパー: 3, シューター: 3, ローラー: 3, マニューバー: 2, チャージャー: 2, スピナー: 2, フデ: 1, ストリンガー: 1 },
    specials: {
      グレートバリア: 4, ナイスダマ: 4, ウルトラショット: 4, カニタンク: 4,
      テイオウイカ: 3, トリプルトルネード: 3, "メガホンレーザー5.1ch": 3,
      マルチミサイル: 2, ホップソナー: 2, サメライド: 2,
      ジェットパック: 2, スミナガシート: 1, エナジースタンド: 2,
      ウルトラチャクチ: 2, ウルトラハンコ: 1, ショクワンダー: 1,
      キューインキ: 1, アメフラシ: 1, デコイチラシ: 1,
    },
    subs: {
      スプラッシュボム: 4, キューバンボム: 4, スプラッシュシールド: 4,
      トラップ: 3, ロボットボム: 3, クイックボム: 2,
      ポイントセンサー: 2, ジャンプビーコン: 2, ラインマーカー: 2,
      カーリングボム: 1, タンサンボム: 1, トーピード: 2,
      スプリンクラー: 1, ポイズンミスト: 1,
    },
  },
  ガチホコバトル: {
    categories: { シューター: 4, マニューバー: 4, ブラスター: 3, ワイパー: 3, ローラー: 2, フデ: 2, チャージャー: 3, スロッシャー: 2, スピナー: 2, シェルター: 1, ストリンガー: 1 },
    specials: {
      ウルトラショット: 4, カニタンク: 4, マルチミサイル: 4,
      テイオウイカ: 3, ナイスダマ: 3, トリプルトルネード: 3,
      サメライド: 2, ウルトラハンコ: 2, ショクワンダー: 2,
      エナジースタンド: 3, グレートバリア: 2, ジェットパック: 2,
      ウルトラチャクチ: 2, スミナガシート: 1, "メガホンレーザー5.1ch": 2,
      ホップソナー: 1, キューインキ: 1, アメフラシ: 1, デコイチラシ: 1,
    },
    subs: {
      スプラッシュボム: 4, カーリングボム: 4, キューバンボム: 3,
      クイックボム: 3, トーピード: 3, ロボットボム: 2,
      ポイントセンサー: 2, ジャンプビーコン: 2, ラインマーカー: 2,
      スプラッシュシールド: 2, トラップ: 1, タンサンボム: 1,
      スプリンクラー: 1, ポイズンミスト: 1,
    },
  },
  ガチアサリ: {
    categories: { シューター: 4, マニューバー: 4, フデ: 3, ローラー: 2, ワイパー: 2, シェルター: 2, ブラスター: 1, スロッシャー: 1, スピナー: 1, チャージャー: 1, ストリンガー: 1 },
    specials: {
      ウルトラショット: 4, マルチミサイル: 4, サメライド: 4,
      ショクワンダー: 3, エナジースタンド: 3, ナイスダマ: 3,
      カニタンク: 3, テイオウイカ: 3, グレートバリア: 2,
      ウルトラハンコ: 2, ジェットパック: 2, ウルトラチャクチ: 2,
      トリプルトルネード: 2, "メガホンレーザー5.1ch": 2,
      スミナガシート: 1, ホップソナー: 1, キューインキ: 1,
      アメフラシ: 1, デコイチラシ: 1,
    },
    subs: {
      カーリングボム: 4, クイックボム: 4, ジャンプビーコン: 4,
      スプラッシュボム: 3, トーピード: 3, キューバンボム: 2,
      ロボットボム: 2, ポイントセンサー: 2, ラインマーカー: 1,
      タンサンボム: 1, スプリンクラー: 1, トラップ: 1,
      スプラッシュシールド: 1, ポイズンミスト: 1,
    },
  },
};

// =============================================================================
// ステージ詳細データ
// =============================================================================
type StageTrait = {
  size: "narrow" | "medium" | "wide";
  elevation: "flat" | "mixed" | "vertical";
  sightlines: "open" | "mixed" | "closed"; // 射線の通りやすさ
  engageRange: "short" | "mid" | "long";   // メイン交戦距離
  categoryBonus: Record<string, number>;    // ステージ固有のカテゴリ補正
  description: string;
};

const STAGE_TRAITS: Record<string, StageTrait> = {
  ユノハナ大渓谷: {
    size: "wide", elevation: "vertical", sightlines: "mixed", engageRange: "mid",
    categoryBonus: { チャージャー: 3, スピナー: 2, スロッシャー: 3, ブラスター: 2, ストリンガー: 2, ローラー: -1 },
    description: "高低差が激しく中央が開けたステージ。高台からの制圧と曲射が有効",
  },
  ゴンズイ地区: {
    size: "narrow", elevation: "mixed", sightlines: "closed", engageRange: "short",
    categoryBonus: { ブラスター: 4, ローラー: 3, シェルター: 2, スロッシャー: 2, チャージャー: -3 },
    description: "入り組んだ路地が多い狭いステージ。近距離の奇襲が強い",
  },
  ヤガラ市場: {
    size: "narrow", elevation: "mixed", sightlines: "closed", engageRange: "short",
    categoryBonus: { ブラスター: 3, ローラー: 3, スロッシャー: 2, シェルター: 2, チャージャー: -2 },
    description: "壁や障害物が多く入り組んだ構造。曲射や爆風が刺さる",
  },
  マテガイ放水路: {
    size: "narrow", elevation: "flat", sightlines: "mixed", engageRange: "short",
    categoryBonus: { ローラー: 3, マニューバー: 3, フデ: 2, ブラスター: 2, チャージャー: -2 },
    description: "平坦で狭い通路が特徴。機動力のあるブキで素早く塗り広げる戦い",
  },
  ナメロウ金属: {
    size: "medium", elevation: "mixed", sightlines: "mixed", engageRange: "mid",
    categoryBonus: { シューター: 2, マニューバー: 2, スロッシャー: 1 },
    description: "中央での塗り合いが重要。中射程のバランス型ブキが安定",
  },
  マサバ海峡大橋: {
    size: "wide", elevation: "vertical", sightlines: "open", engageRange: "long",
    categoryBonus: { チャージャー: 5, スピナー: 3, ストリンガー: 3, ローラー: -2, フデ: -2 },
    description: "橋の上から長射程で制圧できる広大なステージ。後衛ブキが非常に強い",
  },
  キンメダイ美術館: {
    size: "medium", elevation: "vertical", sightlines: "open", engageRange: "long",
    categoryBonus: { チャージャー: 4, スピナー: 3, ブラスター: 2, スロッシャー: 2, ローラー: -1 },
    description: "見通しが良く高低差も大きい。長射程が射線を通しやすい",
  },
  "マヒマヒリゾート＆スパ": {
    size: "wide", elevation: "flat", sightlines: "open", engageRange: "mid",
    categoryBonus: { スピナー: 3, チャージャー: 2, ストリンガー: 2, マニューバー: 2, ローラー: -1 },
    description: "広くて平坦、見通しが良い。塗り性能と射程のバランスが重要",
  },
  海女美術大学: {
    size: "medium", elevation: "vertical", sightlines: "mixed", engageRange: "mid",
    categoryBonus: { スロッシャー: 4, ブラスター: 3, チャージャー: 2, ローラー: 1 },
    description: "高低差が非常に大きい。高台から曲射できるブキが圧倒的に有利",
  },
  チョウザメ造船: {
    size: "medium", elevation: "mixed", sightlines: "mixed", engageRange: "mid",
    categoryBonus: { シューター: 2, マニューバー: 2, スロッシャー: 1, ブラスター: 1 },
    description: "動く足場が特徴的。中射程でバランスの取れた立ち回りが求められる",
  },
  ザトウマーケット: {
    size: "narrow", elevation: "mixed", sightlines: "closed", engageRange: "short",
    categoryBonus: { ブラスター: 3, ローラー: 3, スロッシャー: 2, シェルター: 2, チャージャー: -2, スピナー: -1 },
    description: "狭くて壁が多い。近距離の爆風や一撃キルが強い",
  },
  スメーシーワールド: {
    size: "wide", elevation: "flat", sightlines: "open", engageRange: "mid",
    categoryBonus: { シューター: 2, スピナー: 3, マニューバー: 2, チャージャー: 2, ストリンガー: 2, ローラー: -1 },
    description: "広くて平坦な開けたステージ。塗り性能と射程が重要",
  },
  コンブトラック: {
    size: "narrow", elevation: "flat", sightlines: "closed", engageRange: "short",
    categoryBonus: { ローラー: 4, ブラスター: 3, マニューバー: 2, フデ: 2, チャージャー: -3, スピナー: -2 },
    description: "非常に狭い通路のステージ。近距離戦が頻発する",
  },
  タカアシ経済特区: {
    size: "wide", elevation: "vertical", sightlines: "open", engageRange: "long",
    categoryBonus: { チャージャー: 4, スピナー: 3, ストリンガー: 3, スロッシャー: 2, ローラー: -2 },
    description: "広大で高低差あり。長射程が有利な開けたステージ",
  },
  クサヤ温泉: {
    size: "narrow", elevation: "mixed", sightlines: "closed", engageRange: "short",
    categoryBonus: { ブラスター: 3, ローラー: 2, スロッシャー: 2, シェルター: 2, チャージャー: -2 },
    description: "狭くて障害物が多い。爆風や曲射が効果的",
  },
  ヒラメが丘団地: {
    size: "medium", elevation: "vertical", sightlines: "mixed", engageRange: "mid",
    categoryBonus: { ブラスター: 3, スロッシャー: 3, ローラー: 2, チャージャー: 1 },
    description: "高低差と壁裏が多い住宅地。上からの攻撃や潜伏キルが有効",
  },
  ネギトロ炭鉱: {
    size: "narrow", elevation: "mixed", sightlines: "closed", engageRange: "short",
    categoryBonus: { ブラスター: 3, ローラー: 2, スロッシャー: 2, マニューバー: 1, チャージャー: -2 },
    description: "動くベルトコンベアが特徴。狭い空間での戦闘が中心",
  },
  タラポートショッピングパーク: {
    size: "wide", elevation: "mixed", sightlines: "mixed", engageRange: "mid",
    categoryBonus: { シューター: 2, スピナー: 2, マニューバー: 2, チャージャー: 1 },
    description: "広めのステージで中央が重要。バランスの良い中射程が安定",
  },
  リュウグウターミナル: {
    size: "medium", elevation: "mixed", sightlines: "mixed", engageRange: "mid",
    categoryBonus: { シューター: 2, マニューバー: 2, スロッシャー: 1, ブラスター: 1 },
    description: "中距離戦が中心のバランスの取れたステージ",
  },
  カジキ空港: {
    size: "wide", elevation: "mixed", sightlines: "open", engageRange: "long",
    categoryBonus: { チャージャー: 3, スピナー: 3, ストリンガー: 2, シューター: 1, ローラー: -1 },
    description: "広くて見通しの良い空港。長射程の制圧力が活きる",
  },
  バイガイ亭: {
    size: "narrow", elevation: "mixed", sightlines: "closed", engageRange: "short",
    categoryBonus: { ブラスター: 3, ローラー: 3, スロッシャー: 2, フデ: 1, チャージャー: -2 },
    description: "狭くて入り組んだ料理店。近距離の奇襲戦が得意なブキ向き",
  },
  オヒョウ海運: {
    size: "medium", elevation: "mixed", sightlines: "mixed", engageRange: "mid",
    categoryBonus: { シューター: 2, マニューバー: 1, スロッシャー: 1, スピナー: 1 },
    description: "バランスの良い中規模ステージ。万能なブキが活躍しやすい",
  },
  ナンプラー遺跡: {
    size: "wide", elevation: "vertical", sightlines: "open", engageRange: "long",
    categoryBonus: { チャージャー: 4, スピナー: 3, ストリンガー: 2, シューター: 1, ローラー: -2, フデ: -2 },
    description: "広大で高低差のある遺跡ステージ。長射程が高台から制圧しやすい",
  },
  マンタマリア号: {
    size: "medium", elevation: "vertical", sightlines: "mixed", engageRange: "mid",
    categoryBonus: { ブラスター: 3, スロッシャー: 3, チャージャー: 2, ローラー: 1, シェルター: 1 },
    description: "船の甲板と船内の二層構造。高低差を活かした曲射や爆風が有効",
  },
  デカライン高架下: {
    size: "medium", elevation: "flat", sightlines: "open", engageRange: "mid",
    categoryBonus: { シューター: 3, マニューバー: 2, スピナー: 2, ワイパー: 1, チャージャー: 1 },
    description: "平坦で見通しの良いステージ。正面の撃ち合いが重要で機動力が活きる",
  },
};

// =============================================================================
// ブキの役割分類
// =============================================================================
type WeaponRole = "front" | "mid" | "back" | "support";

function getWeaponRole(weapon: Weapon): WeaponRole {
  const frontWeapons = new Set([
    "ボールドマーカー", "ボールドマーカーネオ", "ボールドマーカー7",
    "スパッタリー", "スパッタリー・ヒュー", "スパッタリーOWL",
    "カーボンローラー", "カーボンローラーデコ", "カーボンローラーANGL",
    "パブロ", "パブロ・ヒュー", "ノヴァブラスター", "ノヴァブラスターネオ",
    "スプラローラー", "スプラローラーコラボ",
  ]);
  const backWeapons = new Set([
    "スプラチャージャー", "スプラスコープ", "スプラチャージャーコラボ", "スプラスコープコラボ",
    "スプラチャージャーFRST", "スプラスコープFRST",
    "リッター4K", "4Kスコープ", "リッター4Kカスタム", "4Kスコープカスタム",
    "ハイドラント", "ハイドラントカスタム", "ハイドラント圧",
    "ジェットスイーパー", "ジェットスイーパーカスタム", "ジェットスイーパーCOBR",
    "R-PEN/5H", "R-PEN/5B",
  ]);
  const supportWeapons = new Set([
    "わかばシューター", "もみじシューター", "プロモデラーMG", "プロモデラーRG", "プロモデラー彩",
  ]);

  if (frontWeapons.has(weapon.name)) return "front";
  if (backWeapons.has(weapon.name)) return "back";
  if (supportWeapons.has(weapon.name)) return "support";
  return "mid";
}

// 塗り性能スコア
function getPaintScore(weapon: Weapon): number {
  const highPaint = new Set([
    "わかばシューター", "プロモデラーMG", "プロモデラーRG", "プロモデラー彩",
    "N-ZAP85", "N-ZAP89", "シャープマーカー", "シャープマーカーネオ", "シャープマーカーGECK",
    "スプラスピナー", "スプラスピナーコラボ", "スプラスピナーPYTN",
    "ボールドマーカー", "ボールドマーカーネオ", "ボールドマーカー7",
  ]);
  const midPaint = new Set([
    "スプラシューター", "スプラシューターコラボ", "スプラシューター煌", "ヒーローシューターレプリカ",
    ".52ガロン", ".52ガロンデコ", "スプラマニューバー", "スプラマニューバーコラボ", "スプラマニューバー耀",
    "デュアルスイーパー", "デュアルスイーパーカスタム", "デュアルスイーパー蹄",
    "バレルスピナー", "バレルスピナーデコ", "L3リールガン", "L3リールガンD", "L3リールガン箔",
  ]);
  if (highPaint.has(weapon.name)) return 4;
  if (midPaint.has(weapon.name)) return 3;
  if (weapon.category === "チャージャー" || weapon.category === "ブラスター") return 1;
  return 2;
}

// =============================================================================
// スコアリング
// =============================================================================
function scoreWeapon(weapon: Weapon, rule: string, stage: string): number {
  const ruleData = RULE_WEIGHTS[rule];
  if (!ruleData) return 0;

  let score = 0;

  // 1. ブキ個別ティアスコア (最大10点, 重み x3 = 30点)
  score += (WEAPON_TIER[weapon.name] || 2) * 3;

  // 2. ルール別ブキ個別ボーナス (最大6点, 重み x3 = 18点)
  const ruleBonus = RULE_WEAPON_BONUS[rule];
  if (ruleBonus) {
    score += (ruleBonus[weapon.name] || 0) * 3;
  }

  // 3. ルール別カテゴリ適性 (最大4点, 重み x2 = 8点)
  score += (ruleData.categories[weapon.category] || 0) * 2;

  // 4. スペシャル評価 (最大4点, 重み x2 = 8点)
  score += (ruleData.specials[weapon.special] || 0) * 2;

  // 5. サブ評価 (最大4点, 重み x1 = 4点)
  score += ruleData.subs[weapon.sub] || 0;

  // 6. ステージ別カテゴリ補正 (最大5点, 重み x2 = 10点)
  const stageData = STAGE_TRAITS[stage];
  if (stageData) {
    score += (stageData.categoryBonus[weapon.category] || 0) * 2;
  }

  // 7. ナワバリ/エリアでの塗り性能ボーナス
  if (rule === "ナワバリバトル" || rule === "ガチエリア") {
    score += getPaintScore(weapon);
  }

  return score;
}

// =============================================================================
// テキスト生成
// =============================================================================
const ROLE_LABELS: Record<WeaponRole, string> = {
  front: "前衛", mid: "中衛", back: "後衛", support: "塗りサポート",
};

const RULE_TIPS: Record<string, string> = {
  ナワバリバトル: "残り30秒のスペシャル発動タイミングが勝敗を分けます。塗りポイントを意識して立ち回りましょう。",
  ガチエリア: "エリア確保後は無理に攻めず、エリア上の塗りを維持することを優先。スペシャルは打開・固めの要所で使いましょう。",
  ガチヤグラ: "ヤグラに乗り続けることが大事。関門では味方のスペシャルと合わせて一気に突破しましょう。",
  ガチホコバトル: "ホコバリア割りに参加しつつ、割れた瞬間にルートを塗って確保。カウントリードしたら無理せず守りに切り替えましょう。",
  ガチアサリ: "ガチアサリを作ったら味方と合わせてゴールへ。防衛時はゴール前のアサリを拾って敵に渡さないことが重要。",
};

function generateReason(weapon: Weapon, rule: string, stage: string, isFavorite: boolean, tierScore: number): string {
  const stageData = STAGE_TRAITS[stage];
  const role = getWeaponRole(weapon);
  const parts: string[] = [];

  if (isFavorite) {
    parts.push("あなたの得意ブキです！");
  }

  if (tierScore >= 10) {
    parts.push(`${weapon.name}は現環境の最上位ブキの一つです。`);
  } else if (tierScore >= 8) {
    parts.push(`${weapon.name}はXマッチ上位でも高い使用率を誇ります。`);
  } else if (tierScore >= 6) {
    parts.push(`${weapon.name}は競技シーンでも実績のあるブキです。`);
  } else {
    parts.push(`${weapon.name}（${weapon.category}/${ROLE_LABELS[role]}）。`);
  }

  // ルール適性
  const ruleBonus = RULE_WEAPON_BONUS[rule]?.[weapon.name];
  if (ruleBonus && ruleBonus >= 5) {
    parts.push(`${rule}では特に強力で、上位プレイヤーにも愛用されています。`);
  } else if (ruleBonus && ruleBonus >= 3) {
    parts.push(`${rule}との相性が良く、安定した活躍が期待できます。`);
  }

  // ステージ適性
  if (stageData) {
    const catBonus = stageData.categoryBonus[weapon.category] || 0;
    if (catBonus >= 3) {
      parts.push(`${stage}では${weapon.category}が非常に有利なステージです。`);
    } else if (catBonus <= -2) {
      parts.push(`${stage}は${weapon.category}にとってやや不利ですが、サブ・スペシャルの相性でカバーできます。`);
    }
  }

  // サブ・スペシャルの説明
  parts.push(`サブの${weapon.sub}とスペシャルの${weapon.special}の組み合わせが${rule}で活きます。`);

  return parts.join("");
}

function generateTips(weapon: Weapon, rule: string, stage: string): string {
  const stageData = STAGE_TRAITS[stage];
  const role = getWeaponRole(weapon);
  const parts: string[] = [];

  // 役割に応じたアドバイス
  switch (role) {
    case "front":
      parts.push("前線で積極的にキルを狙いましょう。敵の裏取りや潜伏からの奇襲が有効です。");
      break;
    case "back":
      parts.push("後方から射線を通して味方をサポート。安全なポジションを確保して敵の前線を抑えましょう。");
      break;
    case "support":
      parts.push("塗り広げてスペシャルを回すことが最大の仕事。味方が動きやすい盤面を作りましょう。");
      break;
    default:
      parts.push("中距離から前線を維持しつつ、キルと塗りのバランスを意識しましょう。");
  }

  // ステージ別アドバイス
  if (stageData) {
    if (stageData.engageRange === "short" && role === "back") {
      parts.push(`${stage}は交戦距離が近いので、ポジション取りに特に注意が必要です。`);
    } else if (stageData.engageRange === "long" && role === "front") {
      parts.push(`${stage}は見通しが良いので、遮蔽物を使って距離を詰めましょう。`);
    }
  }

  // ルール別Tips
  parts.push(RULE_TIPS[rule] || "");

  return parts.join("");
}

// =============================================================================
// メインの推薦関数
// =============================================================================
type Rec = { weaponName: string; reason: string; tips: string };

function pickTop3(
  scored: { weapon: Weapon; score: number }[],
  rule: string,
  stages: string[],
  filterFn?: (w: Weapon) => boolean,
  isFavSection?: boolean
): Rec[] {
  const result: Rec[] = [];
  const usedCategories = new Set<string>();
  const usedRoles = new Set<string>();
  const stageLabel = stages.join(" / ");

  for (const { weapon } of scored) {
    if (result.length >= 3) break;
    if (filterFn && !filterFn(weapon)) continue;

    const role = getWeaponRole(weapon);

    // 同カテゴリ・同役割の重複を避ける
    if (usedCategories.has(weapon.category)) continue;
    if (usedRoles.has(role) && result.length >= 2) continue;

    usedCategories.add(weapon.category);
    usedRoles.add(role);

    const tierScore = WEAPON_TIER[weapon.name] || 2;

    result.push({
      weaponName: weapon.name,
      reason: generateReason(weapon, rule, stageLabel, !!isFavSection, tierScore),
      tips: generateTips(weapon, rule, stageLabel),
    });
  }

  return result;
}

export function getRecommendations(
  rule: string,
  stages: string[],
  userWeaponNames: string[]
): { allWeapons: Rec[]; myWeapons: Rec[] } {
  const userWeaponSet = new Set(userWeaponNames);

  // 両ステージのスコアを合算して平均（どちらでも活躍できるブキを評価）
  const scored = WEAPONS.map((w) => {
    const totalScore = stages.reduce((sum, st) => sum + scoreWeapon(w, rule, st), 0);
    return { weapon: w, score: totalScore / stages.length };
  });

  // スコア順にソート（同スコアはティアが高い方を優先）
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (WEAPON_TIER[b.weapon.name] || 0) - (WEAPON_TIER[a.weapon.name] || 0);
  });

  // 全ブキから3つ
  const allWeapons = pickTop3(scored, rule, stages);

  // マイブキから3つ
  const myWeapons = userWeaponNames.length > 0
    ? pickTop3(scored, rule, stages, (w) => userWeaponSet.has(w.name), true)
    : [];

  return { allWeapons, myWeapons };
}
