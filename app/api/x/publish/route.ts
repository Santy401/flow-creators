import { NextResponse } from "next/server";
import { getUserClient } from "@/lib/x/client";
import { readSession, writeSession } from "@/lib/x/store";
import { getOAuthClient, getCallbackUrl } from "@/lib/x/client";

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    if (text.length > 280) {
      return NextResponse.json(
        { error: "Text exceeds 280 characters" },
        { status: 400 }
      );
    }

    const session = readSession();
    if (!session) {
      return NextResponse.json(
        { error: "X account not connected" },
        { status: 401 }
      );
    }

    const client = getUserClient(session.tokens.accessToken);

    try {
      const tweet = await client.v2.tweet(text);

      return NextResponse.json({
        success: true,
        tweetId: tweet.data.id,
        url: `https://x.com/${session.user.username}/status/${tweet.data.id}`,
      });
    } catch (apiError: unknown) {
      console.error("[x/publish] API error:", apiError);

      if (
        apiError &&
        typeof apiError === "object" &&
        "code" in apiError &&
        (apiError as { code?: number }).code === 401 &&
        session.tokens.refreshToken
      ) {
        const oauthClient = getOAuthClient();
        const { client: refreshedClient, accessToken, refreshToken, expiresIn } =
          await oauthClient.refreshOAuth2Token(session.tokens.refreshToken);

        session.tokens.accessToken = accessToken;
        session.tokens.refreshToken = refreshToken;
        session.tokens.expiresAt = Date.now() + expiresIn * 1000;
        writeSession(session);

        const tweet = await refreshedClient.v2.tweet(text);

        return NextResponse.json({
          success: true,
          tweetId: tweet.data.id,
          url: `https://x.com/${session.user.username}/status/${tweet.data.id}`,
        });
      }

      const err = apiError as Record<string, unknown>;
      const status = typeof err.code === "number" ? err.code : 500;
      const message =
        typeof err.message === "string"
          ? err.message
          : typeof err.data === "object" && err.data !== null
            ? JSON.stringify(err.data)
            : "Failed to publish tweet";

      return NextResponse.json({ error: message, code: status }, { status });
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
