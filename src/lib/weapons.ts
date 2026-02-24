export type WeaponCategory =
  | "シューター"
  | "ブラスター"
  | "ローラー"
  | "フデ"
  | "チャージャー"
  | "スロッシャー"
  | "スピナー"
  | "マニューバー"
  | "シェルター"
  | "ストリンガー"
  | "ワイパー";

export type Weapon = {
  name: string;
  category: WeaponCategory;
  sub: string;
  special: string;
};

export const WEAPONS: Weapon[] = [
  // シューター
  { name: "わかばシューター", category: "シューター", sub: "スプラッシュボム", special: "グレートバリア" },
  { name: "もみじシューター", category: "シューター", sub: "トーピード", special: "ホップソナー" },
  { name: "スプラシューター", category: "シューター", sub: "キューバンボム", special: "ウルトラショット" },
  { name: "ヒーローシューター レプリカ", category: "シューター", sub: "キューバンボム", special: "ウルトラショット" },
  { name: "スプラシューターコラボ", category: "シューター", sub: "スプラッシュボム", special: "トリプルトルネード" },
  { name: "シャープマーカー", category: "シューター", sub: "クイックボム", special: "カニタンク" },
  { name: "シャープマーカーネオ", category: "シューター", sub: "キューバンボム", special: "トリプルトルネード" },
  { name: "プロモデラーMG", category: "シューター", sub: "タンサンボム", special: "サメライド" },
  { name: "プロモデラーRG", category: "シューター", sub: "スプリンクラー", special: "ナイスダマ" },
  { name: "N-ZAP85", category: "シューター", sub: "キューバンボム", special: "エナジースタンド" },
  { name: "N-ZAP89", category: "シューター", sub: "ロボットボム", special: "デコイチラシ" },
  { name: ".52ガロン", category: "シューター", sub: "スプラッシュシールド", special: "メガホンレーザー5.1ch" },
  { name: ".52ガロンデコ", category: "シューター", sub: "カーリングボム", special: "ホップソナー" },
  { name: ".96ガロン", category: "シューター", sub: "スプリンクラー", special: "インクアーマー" },
  { name: ".96ガロンデコ", category: "シューター", sub: "スプラッシュシールド", special: "ウルトラショット" },
  { name: "ジェットスイーパー", category: "シューター", sub: "ポイントセンサー", special: "アメフラシ" },
  { name: "ジェットスイーパーカスタム", category: "シューター", sub: "クイックボム", special: "ウルトラハンコ" },
  { name: "ボトルガイザー", category: "シューター", sub: "スプラッシュシールド", special: "ウルトラショット" },
  { name: "ボトルガイザーフォイル", category: "シューター", sub: "スプリンクラー", special: "メガホンレーザー5.1ch" },
  { name: "プライムシューター", category: "シューター", sub: "ポイントセンサー", special: "カニタンク" },
  { name: "プライムシューターコラボ", category: "シューター", sub: "キューバンボム", special: "ホップソナー" },
  { name: "L3リールガン", category: "シューター", sub: "カーリングボム", special: "カニタンク" },
  { name: "L3リールガンD", category: "シューター", sub: "クイックボム", special: "ウルトラショット" },
  { name: "H3リールガン", category: "シューター", sub: "ポイントセンサー", special: "マルチミサイル" },
  { name: "H3リールガンD", category: "シューター", sub: "スプラッシュボム", special: "エナジースタンド" },
  { name: "スペースシューター", category: "シューター", sub: "ポイントセンサー", special: "インクアーマー" },
  { name: "スペースシューターコラボ", category: "シューター", sub: "スプラッシュボム", special: "ウルトラショット" },
  { name: "ボールドマーカー", category: "シューター", sub: "カーリングボム", special: "ウルトラハンコ" },
  { name: "ボールドマーカーネオ", category: "シューター", sub: "タンサンボム", special: "メガホンレーザー5.1ch" },
  { name: "ボールドマーカー7", category: "シューター", sub: "スプラッシュボム", special: "ウルトラショット" },

  // ブラスター
  { name: "ホットブラスター", category: "ブラスター", sub: "ロボットボム", special: "ウルトラショット" },
  { name: "ホットブラスターカスタム", category: "ブラスター", sub: "ポイントセンサー", special: "ウルトラハンコ" },
  { name: "ロングブラスター", category: "ブラスター", sub: "キューバンボム", special: "ホップソナー" },
  { name: "ロングブラスターカスタム", category: "ブラスター", sub: "カーリングボム", special: "デコイチラシ" },
  { name: "ラピッドブラスター", category: "ブラスター", sub: "トラップ", special: "トリプルトルネード" },
  { name: "ラピッドブラスターデコ", category: "ブラスター", sub: "トーピード", special: "マルチミサイル" },
  { name: "Rブラスターエリート", category: "ブラスター", sub: "ポイズンミスト", special: "メガホンレーザー5.1ch" },
  { name: "Rブラスターエリートデコ", category: "ブラスター", sub: "ラインマーカー", special: "テイオウイカ" },
  { name: "ノヴァブラスター", category: "ブラスター", sub: "タンサンボム", special: "マルチミサイル" },
  { name: "ノヴァブラスターネオ", category: "ブラスター", sub: "トラップ", special: "ウルトラショット" },
  { name: "クラッシュブラスター", category: "ブラスター", sub: "スプラッシュボム", special: "ウルトラショット" },
  { name: "クラッシュブラスターネオ", category: "ブラスター", sub: "ポイントセンサー", special: "カニタンク" },
  { name: "S-BLAST92", category: "ブラスター", sub: "スプリンクラー", special: "ナイスダマ" },
  { name: "S-BLAST91", category: "ブラスター", sub: "クイックボム", special: "グレートバリア" },

  // ローラー
  { name: "スプラローラー", category: "ローラー", sub: "カーリングボム", special: "グレートバリア" },
  { name: "スプラローラーコラボ", category: "ローラー", sub: "ジャンプビーコン", special: "カニタンク" },
  { name: "カーボンローラー", category: "ローラー", sub: "ロボットボム", special: "ショクワンダー" },
  { name: "カーボンローラーデコ", category: "ローラー", sub: "クイックボム", special: "ウルトラショット" },
  { name: "ダイナモローラー", category: "ローラー", sub: "スプリンクラー", special: "ホップソナー" },
  { name: "ダイナモローラーテスラ", category: "ローラー", sub: "スプラッシュボム", special: "インクアーマー" },
  { name: "ヴァリアブルローラー", category: "ローラー", sub: "スプラッシュシールド", special: "マルチミサイル" },
  { name: "ヴァリアブルローラーフォイル", category: "ローラー", sub: "タンサンボム", special: "メガホンレーザー5.1ch" },
  { name: "ワイドローラー", category: "ローラー", sub: "スプラッシュシールド", special: "キューインキ" },
  { name: "ワイドローラーコラボ", category: "ローラー", sub: "スプラッシュボム", special: "ウルトラショット" },

  // フデ
  { name: "パブロ", category: "フデ", sub: "スプラッシュボム", special: "メガホンレーザー5.1ch" },
  { name: "パブロ・ヒュー", category: "フデ", sub: "トラップ", special: "トリプルトルネード" },
  { name: "ホクサイ", category: "フデ", sub: "キューバンボム", special: "ショクワンダー" },
  { name: "ホクサイ・ヒュー", category: "フデ", sub: "タンサンボム", special: "マルチミサイル" },
  { name: "フィンセント", category: "フデ", sub: "カーリングボム", special: "メガホンレーザー5.1ch" },
  { name: "フィンセント・ヒュー", category: "フデ", sub: "ポイントセンサー", special: "エナジースタンド" },

  // チャージャー
  { name: "スプラチャージャー", category: "チャージャー", sub: "スプラッシュボム", special: "キューインキ" },
  { name: "スプラスコープ", category: "チャージャー", sub: "スプラッシュボム", special: "キューインキ" },
  { name: "スプラチャージャーコラボ", category: "チャージャー", sub: "スプリンクラー", special: "ウルトラショット" },
  { name: "スプラスコープコラボ", category: "チャージャー", sub: "スプリンクラー", special: "ウルトラショット" },
  { name: "リッター4K", category: "チャージャー", sub: "トラップ", special: "ホップソナー" },
  { name: "4Kスコープ", category: "チャージャー", sub: "トラップ", special: "ホップソナー" },
  { name: "リッター4Kカスタム", category: "チャージャー", sub: "ジャンプビーコン", special: "テイオウイカ" },
  { name: "4Kスコープカスタム", category: "チャージャー", sub: "ジャンプビーコン", special: "テイオウイカ" },
  { name: "14式竹筒銃・甲", category: "チャージャー", sub: "カーリングボム", special: "マルチミサイル" },
  { name: "14式竹筒銃・乙", category: "チャージャー", sub: "トーピード", special: "ウルトラショット" },
  { name: "スクイックリンα", category: "チャージャー", sub: "ポイントセンサー", special: "インクアーマー" },
  { name: "スクイックリンβ", category: "チャージャー", sub: "ロボットボム", special: "ウルトラハンコ" },
  { name: "ソイチューバー", category: "チャージャー", sub: "トーピード", special: "マルチミサイル" },
  { name: "ソイチューバーカスタム", category: "チャージャー", sub: "ポイズンミスト", special: "ウルトラショット" },
  { name: "R-PEN/5H", category: "チャージャー", sub: "スプリンクラー", special: "キューインキ" },
  { name: "R-PEN/5B", category: "チャージャー", sub: "ポイントセンサー", special: "ナイスダマ" },

  // スロッシャー
  { name: "バケットスロッシャー", category: "スロッシャー", sub: "スプラッシュボム", special: "トリプルトルネード" },
  { name: "バケットスロッシャーデコ", category: "スロッシャー", sub: "スプリンクラー", special: "デコイチラシ" },
  { name: "ヒッセン", category: "スロッシャー", sub: "クイックボム", special: "エナジースタンド" },
  { name: "ヒッセン・ヒュー", category: "スロッシャー", sub: "ポイントセンサー", special: "ナイスダマ" },
  { name: "スクリュースロッシャー", category: "スロッシャー", sub: "タンサンボム", special: "ナイスダマ" },
  { name: "スクリュースロッシャーネオ", category: "スロッシャー", sub: "ポイントセンサー", special: "マルチミサイル" },
  { name: "オーバーフロッシャー", category: "スロッシャー", sub: "スプリンクラー", special: "アメフラシ" },
  { name: "オーバーフロッシャーデコ", category: "スロッシャー", sub: "キューバンボム", special: "カニタンク" },
  { name: "エクスプロッシャー", category: "スロッシャー", sub: "ポイントセンサー", special: "アメフラシ" },
  { name: "エクスプロッシャーカスタム", category: "スロッシャー", sub: "トーピード", special: "ホップソナー" },
  { name: "モップリン", category: "スロッシャー", sub: "キューバンボム", special: "ショクワンダー" },
  { name: "モップリンD", category: "スロッシャー", sub: "トラップ", special: "メガホンレーザー5.1ch" },

  // スピナー
  { name: "バレルスピナー", category: "スピナー", sub: "スプリンクラー", special: "インクアーマー" },
  { name: "バレルスピナーデコ", category: "スピナー", sub: "ポイントセンサー", special: "ウルトラショット" },
  { name: "ハイドラント", category: "スピナー", sub: "ロボットボム", special: "キューインキ" },
  { name: "ハイドラントカスタム", category: "スピナー", sub: "トラップ", special: "ナイスダマ" },
  { name: "クーゲルシュライバー", category: "スピナー", sub: "タンサンボム", special: "ウルトラショット" },
  { name: "クーゲルシュライバー・ヒュー", category: "スピナー", sub: "ジャンプビーコン", special: "アメフラシ" },
  { name: "スプラスピナー", category: "スピナー", sub: "クイックボム", special: "マルチミサイル" },
  { name: "スプラスピナーコラボ", category: "スピナー", sub: "ポイズンミスト", special: "ウルトラショット" },
  { name: "ノーチラス47", category: "スピナー", sub: "ポイントセンサー", special: "マルチミサイル" },
  { name: "ノーチラス79", category: "スピナー", sub: "キューバンボム", special: "ホップソナー" },
  { name: "イグザミナー", category: "スピナー", sub: "スプラッシュボム", special: "ホップソナー" },
  { name: "イグザミナー・ヒュー", category: "スピナー", sub: "タンサンボム", special: "エナジースタンド" },

  // マニューバー
  { name: "スプラマニューバー", category: "マニューバー", sub: "キューバンボム", special: "カニタンク" },
  { name: "スプラマニューバーコラボ", category: "マニューバー", sub: "スプラッシュボム", special: "ウルトラショット" },
  { name: "デュアルスイーパー", category: "マニューバー", sub: "スプラッシュボム", special: "ホップソナー" },
  { name: "デュアルスイーパーカスタム", category: "マニューバー", sub: "ジャンプビーコン", special: "デコイチラシ" },
  { name: "ケルビン525", category: "マニューバー", sub: "トラップ", special: "ナイスダマ" },
  { name: "ケルビン525デコ", category: "マニューバー", sub: "スプリンクラー", special: "マルチミサイル" },
  { name: "スパッタリー", category: "マニューバー", sub: "トーピード", special: "ウルトラショット" },
  { name: "スパッタリー・ヒュー", category: "マニューバー", sub: "ポイズンミスト", special: "エナジースタンド" },
  { name: "クアッドホッパーブラック", category: "マニューバー", sub: "ロボットボム", special: "サメライド" },
  { name: "クアッドホッパーホワイト", category: "マニューバー", sub: "スプラッシュボム", special: "ウルトラショット" },
  { name: "ガエンFF", category: "マニューバー", sub: "カーリングボム", special: "ウルトラハンコ" },
  { name: "ガエンFFカスタム", category: "マニューバー", sub: "スプラッシュシールド", special: "カニタンク" },

  // シェルター
  { name: "パラシェルター", category: "シェルター", sub: "スプリンクラー", special: "トリプルトルネード" },
  { name: "パラシェルターソレーラ", category: "シェルター", sub: "ロボットボム", special: "ナイスダマ" },
  { name: "キャンピングシェルター", category: "シェルター", sub: "ジャンプビーコン", special: "ウルトラショット" },
  { name: "キャンピングシェルターカーモ", category: "シェルター", sub: "トラップ", special: "マルチミサイル" },
  { name: "スパイガジェット", category: "シェルター", sub: "トラップ", special: "サメライド" },
  { name: "スパイガジェットソレーラ", category: "シェルター", sub: "スプラッシュボム", special: "エナジースタンド" },
  { name: "24式張替傘・甲", category: "シェルター", sub: "スプラッシュシールド", special: "デコイチラシ" },
  { name: "24式張替傘・乙", category: "シェルター", sub: "トーピード", special: "ウルトラショット" },
  { name: "ラクト", category: "シェルター", sub: "カーリングボム", special: "メガホンレーザー5.1ch" },
  { name: "ラクトカスタム", category: "シェルター", sub: "タンサンボム", special: "ナイスダマ" },

  // ストリンガー
  { name: "トライストリンガー", category: "ストリンガー", sub: "ポイズンミスト", special: "メガホンレーザー5.1ch" },
  { name: "トライストリンガーコラボ", category: "ストリンガー", sub: "スプラッシュボム", special: "ウルトラショット" },
  { name: "LACT-450", category: "ストリンガー", sub: "カーリングボム", special: "マルチミサイル" },
  { name: "LACT-450デコ", category: "ストリンガー", sub: "トーピード", special: "ホップソナー" },

  // ワイパー
  { name: "ドライブワイパー", category: "ワイパー", sub: "トーピード", special: "ウルトラショット" },
  { name: "ドライブワイパーデコ", category: "ワイパー", sub: "ジャンプビーコン", special: "マルチミサイル" },
  { name: "ジムワイパー", category: "ワイパー", sub: "クイックボム", special: "ショクワンダー" },
  { name: "ジムワイパー・ヒュー", category: "ワイパー", sub: "カーリングボム", special: "ナイスダマ" },
  { name: "デンタルワイパーミント", category: "ワイパー", sub: "トラップ", special: "グレートバリア" },
  { name: "デンタルワイパースミ", category: "ワイパー", sub: "ポイズンミスト", special: "ウルトラショット" },
];

export const WEAPON_CATEGORIES: WeaponCategory[] = [
  "シューター",
  "ブラスター",
  "ローラー",
  "フデ",
  "チャージャー",
  "スロッシャー",
  "スピナー",
  "マニューバー",
  "シェルター",
  "ストリンガー",
  "ワイパー",
];
