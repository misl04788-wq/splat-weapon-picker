import { WEAPONS, type Weapon } from "./weapons";

// ルール別に有利なブキ特性の重み付け
const RULE_WEIGHTS: Record<string, {
  categories: Record<string, number>;
  specials: Record<string, number>;
  subs: Record<string, number>;
  tips: string;
}> = {
  ナワバリバトル: {
    categories: { シューター: 3, ローラー: 3, フデ: 3, マニューバー: 2, スロッシャー: 2, ワイパー: 2, ブラスター: 1, スピナー: 1, シェルター: 1, チャージャー: 0, ストリンガー: 0 },
    specials: { ナイスダマ: 3, ウルトラショット: 2, マルチミサイル: 2, トリプルトルネード: 2, アメフラシ: 3, サメライド: 1, カニタンク: 1, スミナガシート: 3, ジェットパック: 2, ウルトラチャクチ: 1, テイオウイカ: 1 },
    subs: { カーリングボム: 3, スプラッシュボム: 2, スプリンクラー: 3, キューバンボム: 2, タンサンボム: 2 },
    tips: "塗り効率が高いブキが有利。広い面積を素早く塗れるブキを選びましょう。",
  },
  ガチエリア: {
    categories: { シューター: 3, スピナー: 3, スロッシャー: 3, ブラスター: 2, マニューバー: 2, ワイパー: 2, ローラー: 1, チャージャー: 2, ストリンガー: 2, フデ: 1, シェルター: 1 },
    specials: { ナイスダマ: 3, ウルトラショット: 3, アメフラシ: 3, カニタンク: 3, トリプルトルネード: 2, ホップソナー: 2, マルチミサイル: 2, "メガホンレーザー5.1ch": 2, スミナガシート: 2, ジェットパック: 2, ウルトラチャクチ: 2, テイオウイカ: 1 },
    subs: { スプラッシュボム: 3, キューバンボム: 3, スプリンクラー: 2, タンサンボム: 2, ロボットボム: 1 },
    tips: "エリア確保と維持が重要。塗り性能が高く、エリア上の敵を排除できるブキが強い。",
  },
  ガチヤグラ: {
    categories: { ブラスター: 3, シェルター: 3, スロッシャー: 3, シューター: 2, マニューバー: 2, ローラー: 2, スピナー: 1, チャージャー: 2, ワイパー: 2, フデ: 1, ストリンガー: 1 },
    specials: { ウルトラショット: 3, ナイスダマ: 3, カニタンク: 3, グレートバリア: 3, トリプルトルネード: 2, マルチミサイル: 2, ホップソナー: 2, テイオウイカ: 2, ジェットパック: 2, ウルトラチャクチ: 1, スミナガシート: 1 },
    subs: { スプラッシュボム: 3, キューバンボム: 3, トラップ: 2, スプラッシュシールド: 3, ロボットボム: 2 },
    tips: "ヤグラ上での攻防が鍵。爆風で範囲攻撃できるブキや、ヤグラを守れるバリア系スペシャルが有効。",
  },
  ガチホコバトル: {
    categories: { シューター: 3, マニューバー: 3, フデ: 2, ローラー: 2, ブラスター: 2, ワイパー: 2, スロッシャー: 1, スピナー: 1, チャージャー: 2, シェルター: 1, ストリンガー: 1 },
    specials: { ウルトラショット: 3, カニタンク: 3, マルチミサイル: 3, サメライド: 2, ウルトラハンコ: 2, ショクワンダー: 2, ナイスダマ: 2, トリプルトルネード: 2, テイオウイカ: 2, ジェットパック: 2, ウルトラチャクチ: 2, スミナガシート: 1 },
    subs: { スプラッシュボム: 3, カーリングボム: 3, キューバンボム: 2, クイックボム: 2, トーピード: 2 },
    tips: "ホコを進めるルート確保が重要。キル力が高く機動力のあるブキで道を切り開こう。",
  },
  ガチアサリ: {
    categories: { シューター: 3, マニューバー: 3, フデ: 3, ローラー: 2, ブラスター: 1, ワイパー: 2, スロッシャー: 1, スピナー: 1, チャージャー: 1, シェルター: 2, ストリンガー: 1 },
    specials: { ウルトラショット: 3, マルチミサイル: 3, ナイスダマ: 2, カニタンク: 2, サメライド: 3, ウルトラハンコ: 2, ショクワンダー: 3, グレートバリア: 2, テイオウイカ: 2, ジェットパック: 2, ウルトラチャクチ: 2, スミナガシート: 1 },
    subs: { カーリングボム: 3, クイックボム: 3, スプラッシュボム: 2, トーピード: 2, ジャンプビーコン: 3 },
    tips: "アサリ集めと一気にゴールへ運ぶ機動力が大事。素早く動けるブキやジャンプビーコンが強い。",
  },
};

// ステージ特性（広さ・高低差）
const STAGE_TRAITS: Record<string, { size: "narrow" | "medium" | "wide"; elevation: "flat" | "mixed" | "vertical" }> = {
  ユノハナ大渓谷: { size: "wide", elevation: "vertical" },
  ゴンズイ地区: { size: "narrow", elevation: "mixed" },
  ヤガラ市場: { size: "medium", elevation: "mixed" },
  マテガイ放水路: { size: "narrow", elevation: "flat" },
  ナメロウ金属: { size: "medium", elevation: "mixed" },
  マサバ海峡大橋: { size: "wide", elevation: "vertical" },
  キンメダイ美術館: { size: "medium", elevation: "vertical" },
  "マヒマヒリゾート＆スパ": { size: "wide", elevation: "flat" },
  海女美術大学: { size: "medium", elevation: "vertical" },
  チョウザメ造船: { size: "medium", elevation: "mixed" },
  ザトウマーケット: { size: "narrow", elevation: "mixed" },
  スメーシーワールド: { size: "wide", elevation: "flat" },
  コンブトラック: { size: "narrow", elevation: "flat" },
  タカアシ経済特区: { size: "wide", elevation: "vertical" },
  クサヤ温泉: { size: "narrow", elevation: "mixed" },
  ヒラメが丘団地: { size: "medium", elevation: "vertical" },
  ネギトロ炭鉱: { size: "narrow", elevation: "mixed" },
  タラポートショッピングパーク: { size: "wide", elevation: "flat" },
  リュウグウターミナル: { size: "medium", elevation: "mixed" },
  カジキ空港: { size: "wide", elevation: "mixed" },
  バイガイ亭: { size: "narrow", elevation: "mixed" },
  オヒョウ海運: { size: "medium", elevation: "mixed" },
};

// ステージ特性によるカテゴリボーナス
function getStageCategoryBonus(stage: string): Record<string, number> {
  const traits = STAGE_TRAITS[stage] || { size: "medium", elevation: "mixed" };
  const bonus: Record<string, number> = {};

  if (traits.size === "narrow") {
    bonus["ブラスター"] = (bonus["ブラスター"] || 0) + 3;
    bonus["ローラー"] = (bonus["ローラー"] || 0) + 2;
    bonus["シェルター"] = (bonus["シェルター"] || 0) + 2;
    bonus["チャージャー"] = (bonus["チャージャー"] || 0) - 2;
  } else if (traits.size === "wide") {
    bonus["チャージャー"] = (bonus["チャージャー"] || 0) + 3;
    bonus["スピナー"] = (bonus["スピナー"] || 0) + 2;
    bonus["ストリンガー"] = (bonus["ストリンガー"] || 0) + 2;
    bonus["ローラー"] = (bonus["ローラー"] || 0) - 1;
  }

  if (traits.elevation === "vertical") {
    bonus["ブラスター"] = (bonus["ブラスター"] || 0) + 2;
    bonus["スロッシャー"] = (bonus["スロッシャー"] || 0) + 2;
    bonus["チャージャー"] = (bonus["チャージャー"] || 0) + 1;
  } else if (traits.elevation === "flat") {
    bonus["ローラー"] = (bonus["ローラー"] || 0) + 2;
    bonus["マニューバー"] = (bonus["マニューバー"] || 0) + 2;
    bonus["フデ"] = (bonus["フデ"] || 0) + 1;
  }

  return bonus;
}

function scoreWeapon(weapon: Weapon, rule: string, stage: string): number {
  const ruleData = RULE_WEIGHTS[rule];
  if (!ruleData) return 0;

  let score = 0;

  // ルール別カテゴリスコア
  score += (ruleData.categories[weapon.category] || 0) * 3;

  // ルール別スペシャルスコア
  for (const [sp, w] of Object.entries(ruleData.specials)) {
    if (weapon.special.includes(sp)) score += w * 2;
  }

  // ルール別サブスコア
  for (const [sub, w] of Object.entries(ruleData.subs)) {
    if (weapon.sub.includes(sub)) score += w;
  }

  // ステージ別ボーナス
  const stageBonus = getStageCategoryBonus(stage);
  score += (stageBonus[weapon.category] || 0) * 2;

  return score;
}

function generateReason(weapon: Weapon, rule: string, stage: string): string {
  const traits = STAGE_TRAITS[stage] || { size: "medium", elevation: "mixed" };
  const parts: string[] = [];

  parts.push(`${weapon.category}の${weapon.name}は${rule}で安定した性能を発揮します。`);

  if (traits.size === "narrow") {
    parts.push(`${stage}は狭いステージなので、近〜中距離で戦えるこのブキが活きます。`);
  } else if (traits.size === "wide") {
    parts.push(`${stage}は広いステージなので、射程を活かした立ち回りが可能です。`);
  } else {
    parts.push(`${stage}の中距離戦でバランスの良い戦いができます。`);
  }

  return parts.join("");
}

function generateTips(weapon: Weapon, rule: string): string {
  const ruleData = RULE_WEIGHTS[rule];
  const parts: string[] = [];

  parts.push(`サブの${weapon.sub}で牽制しつつ、スペシャルの${weapon.special}を溜めて要所で発動しましょう。`);
  if (ruleData) {
    parts.push(ruleData.tips);
  }

  return parts.join("");
}

export function getRecommendations(
  rule: string,
  stage: string,
  userWeaponNames: string[]
): { weaponName: string; reason: string; tips: string }[] {
  const userWeaponSet = new Set(userWeaponNames);

  // 全ブキにスコアを付ける
  const scored = WEAPONS.map((w) => {
    let score = scoreWeapon(w, rule, stage);
    // 得意ブキにボーナス
    if (userWeaponSet.has(w.name)) {
      score += 10;
    }
    return { weapon: w, score };
  });

  // スコア順にソート
  scored.sort((a, b) => b.score - a.score);

  // 上位から、カテゴリが被らないように3つ選ぶ
  const result: { weaponName: string; reason: string; tips: string }[] = [];
  const usedCategories = new Set<string>();

  for (const { weapon } of scored) {
    if (result.length >= 3) break;
    if (usedCategories.has(weapon.category)) continue;

    usedCategories.add(weapon.category);

    const isFavorite = userWeaponSet.has(weapon.name);
    let reason = generateReason(weapon, rule, stage);
    if (isFavorite) {
      reason = `あなたの得意ブキです！ ${reason}`;
    }

    result.push({
      weaponName: weapon.name,
      reason,
      tips: generateTips(weapon, rule),
    });
  }

  return result;
}
