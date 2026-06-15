import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { config, discovery } from "../config.js";
import AuthProvider from "../src/provider/AuthProvider.js";
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider config={config} discovery={discovery}>
        <Stack />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
