import React, { useState } from "react";
import { View, Text, Pressable, TextInput, ScrollView, Platform } from "react-native";
import { useRouter } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useAlarm, DayOfWeek } from "../components/alarm-context";
import { X, Check } from "lucide-react-native";

const DAYS: DayOfWeek[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function ModalScreen() {
  const router = useRouter();
  const { addAlarm } = useAlarm();

  const [date, setDate] = useState(new Date());
  const [label, setLabel] = useState("Alarm");
  const [selectedDays, setSelectedDays] = useState<DayOfWeek[]>([]);

  const toggleDay = (day: DayOfWeek) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter((d) => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleSave = async () => {
    await addAlarm(date, label, selectedDays);
    router.back();
  };

  return (
    <View className="flex-1 bg-neutral-900">
      {/* Header */}
      <View className="flex-row justify-between items-center px-4 py-4 bg-neutral-900 border-b border-neutral-800">
        <Pressable onPress={() => router.back()} className="p-2">
           <Text className="text-orange-500 text-lg">Cancel</Text>
        </Pressable>
        <Text className="text-white text-lg font-bold">Add Alarm</Text>
        <Pressable onPress={handleSave} className="p-2">
           <Text className="text-orange-500 text-lg font-bold">Save</Text>
        </Pressable>
      </View>

      <ScrollView className="flex-1 px-4 pt-6">

        {/* Time Picker */}
        <View className="items-center justify-center bg-neutral-800 rounded-2xl p-6 mb-6">
             <DateTimePicker
                value={date}
                mode="time"
                display="spinner"
                onChange={(event, selectedDate) => {
                    if (selectedDate) setDate(selectedDate);
                }}
                textColor="white"
                themeVariant="dark" // iOS specific
             />
        </View>

        {/* Label Input */}
        <View className="bg-neutral-800 rounded-2xl px-4 py-3 mb-6 flex-row items-center justify-between">
            <Text className="text-white text-lg">Label</Text>
            <TextInput
                value={label}
                onChangeText={setLabel}
                className="text-neutral-400 text-lg text-right flex-1 ml-4"
                placeholder="Alarm"
                placeholderTextColor="#666"
            />
        </View>

        {/* Repeat Days */}
        <View className="bg-neutral-800 rounded-2xl p-4 mb-6">
            <Text className="text-white text-lg mb-4">Repeat</Text>
            <View className="flex-row justify-between flex-wrap gap-2">
                {DAYS.map((day) => {
                    const isSelected = selectedDays.includes(day);
                    return (
                        <Pressable
                            key={day}
                            onPress={() => toggleDay(day)}
                            className={`w-10 h-10 rounded-full items-center justify-center ${
                                isSelected ? "bg-orange-500" : "bg-neutral-700"
                            }`}
                        >
                            <Text className={`font-bold ${isSelected ? "text-white" : "text-neutral-400"}`}>
                                {day.charAt(0)}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>

      </ScrollView>
    </View>
  );
}
