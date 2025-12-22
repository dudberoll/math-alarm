import React, { useState } from 'react';
import { View, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useAlarms } from '@/components/alarm-context';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AddAlarmScreen() {
  const router = useRouter();
  const { addAlarm } = useAlarms();

  const [time, setTime] = useState("");
  const [label, setLabel] = useState("");
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [error, setError] = useState("");

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleSave = () => {
    if (!time) {
      setError("Please enter a time (HH:mm)");
      return;
    }
    // Simple validation for HH:mm
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(time)) {
      setError("Invalid time format. Use HH:mm (e.g. 08:30)");
      return;
    }

    addAlarm({
      time,
      label: label || "Alarm",
      days: selectedDays.length > 0 ? selectedDays : ["Once"],
    });

    router.back();
  };

  return (
    <View className="flex-1 bg-neutral-950 p-6">
      <StatusBar style="light" />
      <View className="flex-1">
        <Text className="text-3xl font-bold text-white mb-8 mt-4">New Alarm</Text>

        <View className="space-y-6">
          <View>
            <Text className="text-sm font-medium text-neutral-400 mb-2">Time (24h)</Text>
            <Input
              value={time}
              onChangeText={(t) => { setTime(t); setError(""); }}
              placeholder="07:00"
              placeholderTextColor="#525252"
              className="text-4xl h-20 bg-transparent border-0 border-b border-neutral-800 text-white p-0"
              keyboardType="numbers-and-punctuation"
            />
             {error ? <Text className="text-red-500 text-sm mt-1">{error}</Text> : null}
          </View>

          <View>
             <Text className="text-sm font-medium text-neutral-400 mb-2">Label</Text>
             <Input
               value={label}
               onChangeText={setLabel}
               placeholder="Morning Alarm"
               className="bg-neutral-900 border-neutral-800 text-white"
             />
          </View>

          <View>
            <Text className="text-sm font-medium text-neutral-400 mb-2">Repeat</Text>
            <View className="flex-row flex-wrap gap-2">
              {DAYS.map((day) => (
                <TouchableOpacity
                  key={day}
                  onPress={() => toggleDay(day)}
                  className={cn(
                    "h-10 w-10 rounded-full items-center justify-center border",
                    selectedDays.includes(day)
                      ? "bg-primary border-primary"
                      : "bg-neutral-900 border-neutral-800"
                  )}
                >
                  <Text className={cn(
                    "text-xs font-bold",
                    selectedDays.includes(day) ? "text-neutral-900" : "text-neutral-400"
                  )}>
                    {day.charAt(0)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </View>

      <View className="gap-4 mb-8">
        <Button size="lg" onPress={handleSave} className="w-full bg-white">
          <Text className="text-black font-bold">Save Alarm</Text>
        </Button>
        <Button variant="ghost" onPress={() => router.back()} className="w-full">
          <Text className="text-neutral-400">Cancel</Text>
        </Button>
      </View>
    </View>
  );
}
