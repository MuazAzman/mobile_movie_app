import { Stack } from "expo-router";

import "./globals.css";

//todo Flow skrin untuk expo go
export default function RootLayout() {
  return (
    <Stack>
      {/*//todo Dia akan pergi ke folder (tabs) dan mencari file index.tsx atau page pertama dalam _layout.tsx  */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/*//todo ini hanya akan berfungsi ketika user menekan link movie dan stack akan menimbulkan page baru iaitu details movie */}
      <Stack.Screen name="movies/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
