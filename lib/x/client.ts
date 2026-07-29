import { TwitterApi } from "twitter-api-v2";

const CLIENT_ID = process.env.X_CLIENT_ID!;
const CLIENT_SECRET = process.env.X_CLIENT_SECRET!;

export function getOAuthClient() {
  return new TwitterApi({
    clientId: CLIENT_ID,
    clientSecret: CLIENT_SECRET,
  });
}

export function getAppClient() {
  return new TwitterApi(process.env.X_BEARER_TOKEN!);
}

export function getUserClient(accessToken: string) {
  return new TwitterApi(accessToken);
}

export function getCallbackUrl() {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://127.0.0.1:3000";
  return `${base}/api/x/callback`;
}

export function getAuthScope() {
  return ["tweet.read", "tweet.write", "users.read", "offline.access"];
}
