// app/_layout.tsx
// app/_layout.tsx
import { Stack } from "expo-router";
import { StyleSheet, useColorScheme } from "react-native";

export default function Layout() {
  const colorScheme = useColorScheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colorScheme === "dark" ? "#0f172a" : "#fff",
        },
        headerTintColor: colorScheme === "dark" ? "#fff" : "#000",
        headerShown: false,
      }}
    />
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 40,
  },

});
