import React, { useState, useEffect } from "react";
import { View, Text, FlatList, Switch, Pressable } from "react-native";
import { Link, useRouter } from "expo-router";
import { Plus, Trash2 } from "lucide-react-native";
import { useAlarm, Alarm, DayOfWeek } from "../../components/alarm-context";
import { Card } from "../../components/ui/card";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AlarmListScreen() {
  const router = useRouter();
  const { alarms, toggleAlarm, removeAlarm } = useAlarm();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const renderItem = ({ item }: { item: Alarm }) => {
    const date = new Date(item.time);
    const timeString = date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const daysText = item.days.length === 0
        ? "Once"
        : item.days.length === 7
            ? "Every day"
            : item.days.join(", ");

    return (
      <View className="mb-4">
        <Card className="flex-row items-center justify-between">
          <View className="flex-1">
            <View className="flex-row items-end items-baseline">
                <Text className="text-5xl font-light text-white tracking-tighter">
                  {timeString.replace(/AM|PM/i, "").trim()}
                </Text>
                <Text className="text-xl text-neutral-500 ml-2 mb-1.5 font-medium">
                  {date.getHours() >= 12 ? "PM" : "AM"}
                </Text>
            </View>
            <Text className="text-neutral-400 text-sm font-medium uppercase mt-1">
              {item.label}, {daysText}
            </Text>
          </View>

          <View className="items-center justify-center space-y-4 gap-4">
             <Switch
              trackColor={{ false: "#333", true: "#34C759" }}
              thumbColor={"#fff"}
              onValueChange={(val) => toggleAlarm(item.id, val)}
              value={item.active}
            />
             <Pressable
                onPress={() => removeAlarm(item.id)}
                className="p-2 active:opacity-50"
             >
                 <Trash2 size={20} color="#EF4444" />
             </Pressable>
          </View>
        </Card>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-black px-4">
      <View className="flex-row justify-between items-center py-6">
        <View>
             <Text className="text-neutral-400 font-medium text-lg uppercase tracking-wider">
                Current Time
             </Text>
             <Text className="text-white text-4xl font-light tracking-tight mt-1">
                {formatTime(currentTime)}
             </Text>
        </View>
        <Link href="/modal" asChild>
          <Pressable className="bg-neutral-800 p-3 rounded-full active:bg-neutral-700">
            <Plus color="#fff" size={28} />
          </Pressable>
        </Link>
      </View>

      <Text className="text-white text-3xl font-bold mb-6">Alarms</Text>

      <FlatList
        data={alarms}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={
          <Text className="text-neutral-500 text-center mt-10 text-lg">
            No alarms set.
          </Text>
        }
      />
    </SafeAreaView>
  );
}
