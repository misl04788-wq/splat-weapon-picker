import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { nickname, password } = await req.json();

  if (!nickname || !password) {
    return NextResponse.json({ error: "ニックネームとパスワードを入力してください" }, { status: 400 });
  }
  if (nickname.length < 2 || nickname.length > 20) {
    return NextResponse.json({ error: "ニックネームは2〜20文字にしてください" }, { status: 400 });
  }
  if (password.length < 4) {
    return NextResponse.json({ error: "パスワードは4文字以上にしてください" }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { nickname } });
  if (existing) {
    return NextResponse.json({ error: "このニックネームは既に使われています" }, { status: 409 });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { nickname, passwordHash },
  });

  await createSession(user.id);

  return NextResponse.json({ id: user.id, nickname: user.nickname });
}
