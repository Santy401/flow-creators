import { NextResponse } from "next/server";
import { clearSession, readSession } from "@/lib/x/store";

export async function POST() {
  const session = readSession();

  if (!session) {
    return NextResponse.json({ success: true });
  }

  clearSession();

  return NextResponse.json({ success: true });
}
