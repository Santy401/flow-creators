export type XTokens = {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
};

export type XUser = {
  id: string;
  username: string;
  name: string;
};

export type XSession = {
  user: XUser;
  tokens: XTokens;
  connectedAt: string;
};
