import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AlarmProvider } from "../components/alarm-context";
import { View } from "react-native";

export default function RootLayout() {
  return (
    <AlarmProvider>
      <View className="flex-1 bg-black">
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: "#000000",
            },
            headerTintColor: "#fff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
            contentStyle: {
              backgroundColor: "#000000",
            },
          }}
        >
          <Stack.Screen
            name="(tabs)/index"
            options={{
              title: "Alarms",
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="modal"
            options={{
              presentation: "modal",
              title: "Add Alarm",
              headerShown: false,
            }}
          />
        </Stack>
      </View>
    </AlarmProvider>
  );
}
