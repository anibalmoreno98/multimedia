import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
          <Stack.Screen name="index" options={{ title: "Inicio" }} />
          <Stack.Screen name="audio" options={{ title: "Pantalla de Audio" }} />
          <Stack.Screen name="video" options={{ title: "Pantalla de Video" }} />
        </Stack>
}
