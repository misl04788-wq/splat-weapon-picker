import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { WEAPONS } from "@/lib/weapons";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const { rule, stage } = await req.json();
  if (!rule || !stage) {
    return NextResponse.json({ error: "ルールとステージを選択してください" }, { status: 400 });
  }

  const userWeapons = await prisma.userWeapon.findMany({
    where: { userId: session.userId },
  });

  const userWeaponNames = userWeapons.map((w) => w.weaponName);

  const weaponListForContext = WEAPONS.map(
    (w) => `${w.name}（${w.category}、サブ: ${w.sub}、スペシャル: ${w.special}）`
  ).join("\n");

  const prompt = `あなたはスプラトゥーン3の熟練プレイヤーです。
ユーザーの得意ブキとルール・ステージを考慮して、最適なブキを3つ推薦してください。

## ユーザーの得意ブキ
${userWeaponNames.length > 0 ? userWeaponNames.join("、") : "（まだ登録されていません）"}

## 対戦条件
- ルール: ${rule}
- ステージ: ${stage}

## 全ブキリスト
${weaponListForContext}

## 回答形式
以下のJSON形式で回答してください。JSON以外のテキストは含めないでください。
{
  "recommendations": [
    {
      "weaponName": "ブキ名",
      "reason": "このブキを推薦する理由（2-3文）",
      "tips": "このブキでの立ち回りポイント（2-3文）"
    }
  ]
}

得意ブキが登録されている場合は、それらを優先的に検討しつつ、ルールとステージに合っていなければ他のブキも推薦してください。
得意ブキが未登録の場合は、ルールとステージに最適なブキを推薦してください。`;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "AIの応答を解析できませんでした" }, { status: 500 });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Gemini API error:", error);
    return NextResponse.json({ error: "AI診断中にエラーが発生しました" }, { status: 500 });
  }
}
