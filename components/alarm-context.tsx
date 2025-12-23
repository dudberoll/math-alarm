import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { Alert, Platform } from "react-native";
import { MathModal } from "./math-modal";

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export type DayOfWeek = "Sun" | "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";

export interface Alarm {
  id: string;
  time: string; // ISO string for time
  label: string;
  days: DayOfWeek[];
  active: boolean;
  notificationIds: string[]; // Store IDs of scheduled notifications
}

interface AlarmContextType {
  alarms: Alarm[];
  addAlarm: (time: Date, label: string, days: DayOfWeek[]) => Promise<void>;
  toggleAlarm: (id: string, value: boolean) => Promise<void>;
  removeAlarm: (id: string) => Promise<void>;
}

const AlarmContext = createContext<AlarmContextType | undefined>(undefined);

export function useAlarm() {
  const context = useContext(AlarmContext);
  if (!context) {
    throw new Error("useAlarm must be used within an AlarmProvider");
  }
  return context;
}

export function AlarmProvider({ children }: { children: React.ReactNode }) {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [isRinging, setIsRinging] = useState(false);

  useEffect(() => {
    loadAlarms();
    registerForPushNotificationsAsync();

    const subscription = Notifications.addNotificationResponseReceivedListener(response => {
        setIsRinging(true);
    });

    const foregroundSubscription = Notifications.addNotificationReceivedListener(notification => {
        setIsRinging(true);
    });

    return () => {
      subscription.remove();
      foregroundSubscription.remove();
    };
  }, []);

  const loadAlarms = async () => {
    try {
      const stored = await AsyncStorage.getItem("alarms");
      if (stored) {
        setAlarms(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load alarms", e);
    }
  };

  const saveAlarms = async (newAlarms: Alarm[]) => {
    try {
      await AsyncStorage.setItem("alarms", JSON.stringify(newAlarms));
      setAlarms(newAlarms);
    } catch (e) {
      console.error("Failed to save alarms", e);
    }
  };

  const scheduleAlarmNotifications = async (alarm: Alarm): Promise<string[]> => {
    const ids: string[] = [];
    const date = new Date(alarm.time);

    if (alarm.days.length === 0) {
        const triggerDate = new Date();
        triggerDate.setHours(date.getHours(), date.getMinutes(), 0, 0);
        if (triggerDate <= new Date()) {
            triggerDate.setDate(triggerDate.getDate() + 1);
        }

        const id = await Notifications.scheduleNotificationAsync({
            content: {
                title: "Math Alarm",
                body: alarm.label || "Time to wake up!",
                sound: "default",
                data: { alarmId: alarm.id },
            },
            trigger: triggerDate,
        });
        ids.push(id);
    } else {
        const dayMap: Record<DayOfWeek, number> = {
            "Sun": 1, "Mon": 2, "Tue": 3, "Wed": 4, "Thu": 5, "Fri": 6, "Sat": 7
        };

        for (const day of alarm.days) {
            const weekday = dayMap[day];
            const id = await Notifications.scheduleNotificationAsync({
                content: {
                    title: "Math Alarm",
                    body: alarm.label || "Time to wake up!",
                    sound: "default",
                    data: { alarmId: alarm.id },
                },
                trigger: {
                    hour: date.getHours(),
                    minute: date.getMinutes(),
                    weekday: weekday,
                    repeats: true,
                },
            });
            ids.push(id);
        }
    }
    return ids;
  };

  const cancelAlarmNotifications = async (notificationIds: string[]) => {
      for (const id of notificationIds) {
          await Notifications.cancelScheduledNotificationAsync(id);
      }
  };

  const addAlarm = async (time: Date, label: string, days: DayOfWeek[]) => {
    const newAlarm: Alarm = {
      id: Date.now().toString(),
      time: time.toISOString(),
      label,
      days,
      active: true,
      notificationIds: [],
    };

    const ids = await scheduleAlarmNotifications(newAlarm);
    newAlarm.notificationIds = ids;

    await saveAlarms([...alarms, newAlarm]);
  };

  const toggleAlarm = async (id: string, value: boolean) => {
    const updatedAlarms = [...alarms];
    const index = updatedAlarms.findIndex(a => a.id === id);
    if (index === -1) return;

    const alarm = updatedAlarms[index];

    if (!value) {
        await cancelAlarmNotifications(alarm.notificationIds);
        alarm.notificationIds = [];
    }
    else {
        const ids = await scheduleAlarmNotifications(alarm);
        alarm.notificationIds = ids;
    }

    alarm.active = value;
    await saveAlarms(updatedAlarms);
  };

  const removeAlarm = async (id: string) => {
    const alarm = alarms.find(a => a.id === id);
    if (alarm) {
        await cancelAlarmNotifications(alarm.notificationIds);
    }
    const filtered = alarms.filter(a => a.id !== id);
    await saveAlarms(filtered);
  };

  const handleCorrectAnswer = () => {
      setIsRinging(false);
  };

  return (
    <AlarmContext.Provider value={{ alarms, addAlarm, toggleAlarm, removeAlarm }}>
      {children}
      <MathModal
        visible={isRinging}
        onCorrectAnswer={handleCorrectAnswer}
      />
    </AlarmContext.Provider>
  );
}

async function registerForPushNotificationsAsync() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    Alert.alert('Permission required', 'Please enable notifications to use the alarm!');
    return;
  }
}
