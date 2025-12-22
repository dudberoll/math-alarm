import React, { useState } from 'react';
import { StyleSheet, FlatList, View as RNView, TouchableOpacity, Alert } from 'react-native';
import { useAlarms } from '@/components/alarm-context';
import { Text } from '@/components/ui/text';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { MathChallengeModal } from '@/components/math-challenge-modal';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from '@/lib/utils';

export default function AlarmListScreen() {
  const { alarms, toggleAlarm, removeAlarm } = useAlarms();
  const router = useRouter();

  const [challengeVisible, setChallengeVisible] = useState(false);
  const [pendingAlarmId, setPendingAlarmId] = useState<string | null>(null);

  const handleToggle = (id: string, currentStatus: boolean) => {
    if (currentStatus) {
      // Trying to turn OFF -> Show Challenge
      setPendingAlarmId(id);
      setChallengeVisible(true);
    } else {
      // Turning ON -> Just do it
      toggleAlarm(id, true);
    }
  };

  const handleChallengeSuccess = () => {
    if (pendingAlarmId) {
      toggleAlarm(pendingAlarmId, false);
      setPendingAlarmId(null);
      setChallengeVisible(false);
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Alarm",
      "Are you sure you want to delete this alarm?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => removeAlarm(id) }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="px-6 py-6 flex-row justify-between items-center bg-black">
        <Text className="text-4xl font-bold tracking-tight text-white">Alarms</Text>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-neutral-900 w-10 h-10 items-center justify-center"
          onPress={() => router.push("/modal")} // We'll use the modal route for adding
        >
          <Plus size={24} color="#fff" />
        </Button>
      </View>

      <FlatList
        data={alarms}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 24, gap: 16 }}
        renderItem={({ item }) => (
          <View
            className={cn(
              "relative overflow-hidden rounded-3xl p-6 border border-transparent mb-4",
              item.isActive ? "bg-neutral-900 border-neutral-800" : "bg-neutral-900/50 opacity-60"
            )}
          >
             <View className="flex-row justify-between items-center">
              <View className="flex-1">
                <Text className="text-5xl font-light tracking-tighter text-white">{item.time}</Text>
                <View className="mt-2">
                  <Text className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                    {item.label}
                  </Text>
                  <Text className="text-[10px] text-neutral-500 mt-0.5">{item.days.join(", ")}</Text>
                </View>
              </View>

              <View className="items-center gap-4">
                 <Switch
                  value={item.isActive}
                  onValueChange={() => handleToggle(item.id, item.isActive)}
                  className=""
                />
                 <TouchableOpacity onPress={() => handleDelete(item.id)}>
                   <Trash2 size={20} color="#ef4444" />
                 </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <MathChallengeModal
        visible={challengeVisible}
        onSuccess={handleChallengeSuccess}
        onCancel={() => setChallengeVisible(false)}
      />
    </SafeAreaView>
  );
}

// Helper View for styles
const View = ({ className, children, ...props }: any) => (
  <RNView className={className} {...props}>{children}</RNView>
);
