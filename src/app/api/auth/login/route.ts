import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { nickname, password } = await req.json();

  if (!nickname || !password) {
    return NextResponse.json({ error: "ニックネームとパスワードを入力してください" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { nickname } });
  if (!user) {
    return NextResponse.json({ error: "ニックネームまたはパスワードが間違っています" }, { status: 401 });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: "ニックネームまたはパスワードが間違っています" }, { status: 401 });
  }

  await createSession(user.id);

  return NextResponse.json({ id: user.id, nickname: user.nickname });
}
