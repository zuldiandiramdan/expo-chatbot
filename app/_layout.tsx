import { SplashScreen, Stack } from "expo-router";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  SplashScreen.hideAsync();

  return(
    <Stack screenOptions={{ headerShown : false}}>
      <Stack.Screen name="index" />
    </Stack>
  );
}
