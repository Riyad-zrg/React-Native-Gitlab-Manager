export const config = {
  clientId: process.env.EXPO_PUBLIC_CLIENT_ID,
  scopes: ["api"],
  redirectUri: "gitlabmanager://",
  usePKCE: true,
  api: "https://iut-info.univ-reims.fr/gitlab/api/v4/",
};

export const discovery = {
  authorizationEndpoint:
    "https://iut-info.univ-reims.fr/gitlab/oauth/authorize",
  tokenEndpoint: "https://iut-info.univ-reims.fr/gitlab/oauth/token",
  discoveryEndPoint:
    "https://iut-info.univ-reims.fr/gitlab/.well-known/openid-configuration",
};
