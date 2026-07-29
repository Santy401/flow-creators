import { NextResponse } from "next/server";
import { getOAuthClient, getCallbackUrl } from "@/lib/x/client";
import { writeSession } from "@/lib/x/store";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");

    if (error) {
      return NextResponse.redirect(
        new URL("/?x_error=" + error, process.env.NEXT_PUBLIC_APP_URL)
      );
    }

    if (!code || !state) {
      return NextResponse.json({ error: "Missing code or state" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const savedState = cookieStore.get("x_state")?.value;
    const codeVerifier = cookieStore.get("x_code_verifier")?.value;

    if (!savedState || savedState !== state) {
      return NextResponse.json({ error: "State mismatch" }, { status: 400 });
    }
    if (!codeVerifier) {
      return NextResponse.json({ error: "Missing code verifier" }, { status: 400 });
    }

    const client = getOAuthClient();
    const callbackUrl = getCallbackUrl();

    const { client: loggedClient, accessToken, refreshToken, expiresIn } =
      await client.loginWithOAuth2({
        code,
        codeVerifier,
        redirectUri: callbackUrl,
      });

    const me = await loggedClient.v2.me();

    writeSession({
      user: {
        id: me.data.id,
        username: me.data.username,
        name: me.data.name,
      },
      tokens: {
        accessToken,
        refreshToken,
        expiresAt: Date.now() + expiresIn * 1000,
      },
      connectedAt: new Date().toISOString(),
    });

    const redirectUrl = new URL("/", process.env.NEXT_PUBLIC_APP_URL);
    redirectUrl.searchParams.set("x_connected", "true");

    const response = NextResponse.redirect(redirectUrl);
    response.cookies.delete("x_code_verifier");
    response.cookies.delete("x_state");

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "OAuth callback failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
