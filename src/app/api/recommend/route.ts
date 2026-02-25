import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { getRecommendations } from "@/lib/recommend";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const { rule, stages } = await req.json();
  if (!rule || !stages || !Array.isArray(stages) || stages.length !== 2) {
    return NextResponse.json({ error: "ルールとステージ2つを選択してください" }, { status: 400 });
  }

  const userWeapons = await prisma.userWeapon.findMany({
    where: { userId: session.userId },
  });

  const userWeaponNames = userWeapons.map((w) => w.weaponName);

  try {
    const { allWeapons, myWeapons } = getRecommendations(rule, stages, userWeaponNames);
    return NextResponse.json({ allWeapons, myWeapons });
  } catch (error) {
    console.error("Recommendation error:", error);
    return NextResponse.json({ error: "診断中にエラーが発生しました" }, { status: 500 });
  }
}
