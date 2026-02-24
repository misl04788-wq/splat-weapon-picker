import { NextResponse } from "next/server";
import { WEAPONS } from "@/lib/weapons";

export async function GET() {
  return NextResponse.json(WEAPONS);
}
