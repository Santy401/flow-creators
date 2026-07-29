import { NextResponse } from "next/server";
import { getOAuthClient, getCallbackUrl, getAuthScope } from "@/lib/x/client";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const client = getOAuthClient();
    const callbackUrl = getCallbackUrl();
    const scope = getAuthScope();

    const { url, codeVerifier, state } = client.generateOAuth2AuthLink(
      callbackUrl,
      { scope }
    );

    const cookieStore = await cookies();
    cookieStore.set("x_code_verifier", codeVerifier, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 5,
    });
    cookieStore.set("x_state", state, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 5,
    });

    return NextResponse.redirect(url);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to initiate OAuth";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
