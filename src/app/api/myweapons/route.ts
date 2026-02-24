import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const weapons = await prisma.userWeapon.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(weapons);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const { weaponName } = await req.json();
  if (!weaponName) {
    return NextResponse.json({ error: "ブキ名が必要です" }, { status: 400 });
  }

  try {
    const weapon = await prisma.userWeapon.create({
      data: { userId: session.userId, weaponName },
    });
    return NextResponse.json(weapon);
  } catch {
    return NextResponse.json({ error: "このブキは既に登録されています" }, { status: 409 });
  }
}
