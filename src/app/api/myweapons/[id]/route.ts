import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const id = parseInt(params.id);
  if (isNaN(id)) {
    return NextResponse.json({ error: "無効なIDです" }, { status: 400 });
  }

  const weapon = await prisma.userWeapon.findUnique({ where: { id } });
  if (!weapon || weapon.userId !== session.userId) {
    return NextResponse.json({ error: "ブキが見つかりません" }, { status: 404 });
  }

  await prisma.userWeapon.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
