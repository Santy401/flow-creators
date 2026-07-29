import { NextResponse } from "next/server";
import { readSession } from "@/lib/x/store";

export async function GET() {
  const session = readSession();

  if (!session) {
    return NextResponse.json({ connected: false });
  }

  const expired = session.tokens.expiresAt
    ? Date.now() > session.tokens.expiresAt
    : false;

  return NextResponse.json({
    connected: !expired,
    user: session.user,
    connectedAt: session.connectedAt,
    expired,
  });
}
