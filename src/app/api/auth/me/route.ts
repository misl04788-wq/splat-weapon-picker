import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json(null);
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, nickname: true },
  });

  if (!user) {
    return NextResponse.json(null);
  }

  return NextResponse.json({ id: user.id, nickname: user.nickname });
}
