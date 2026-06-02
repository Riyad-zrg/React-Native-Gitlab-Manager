import { Stack } from "expo-router";
import AuthProvider from "../src/provider/AuthProvider.js";

export default function RootLayout() {
  const config = {
    clientId: process.env.CLIENTID,
    scopes: ["api"],
    redirectUri: "gitlabmanager://",
    usePKCE: true,
    api: "https://iut-info.univ-reims.fr/gitlab/api/v4/",
  };

  const discovery = {
    authorizationEndpoint:
      "https://iut-info.univ-reims.fr/gitlab/oauth/authorize",
    tokenEndpoint: "https://iut-info.univ-reims.fr/gitlab/oauth/token",
    discoveryEndPoint:
      "https://iut-info.univ-reims.fr/gitlab/.well-known/openid-configuration",
  };

  return (
    <AuthProvider config={config} discovery={discovery}>
      <Stack />
    </AuthProvider>
  );
}
