import { Stack } from "expo-router";
import { config, discovery } from "../config.js";
import AuthProvider from "../src/provider/AuthProvider.js";

export default function RootLayout() {
  return (
    <AuthProvider config={config} discovery={discovery}>
      <Stack />
    </AuthProvider>
  );
}
