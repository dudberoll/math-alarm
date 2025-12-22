import React, { createContext, useContext, useState, useEffect } from "react"
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Alarm {
  id: string
  time: string // Format "HH:mm"
  label: string
  isActive: boolean
  days: string[] // e.g., ["Mon", "Tue"]
}

interface AlarmContextType {
  alarms: Alarm[]
  addAlarm: (alarm: Omit<Alarm, "id" | "isActive">) => void
  toggleAlarm: (id: string, active: boolean) => void
  removeAlarm: (id: string) => void
}

const AlarmContext = createContext<AlarmContextType | undefined>(undefined)

export function AlarmProvider({ children }: { children: React.ReactNode }) {
  const [alarms, setAlarms] = useState<Alarm[]>([
     { id: "1", time: "07:30", label: "Morning Routine", isActive: true, days: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
     { id: "2", time: "08:15", label: "Work Prep", isActive: false, days: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
  ])

  // Load alarms from storage on mount (optional, skipping for now to keep it simple but good practice)
  // useEffect(() => { ... }, [])

  const addAlarm = (alarmData: Omit<Alarm, "id" | "isActive">) => {
    const newAlarm: Alarm = {
      ...alarmData,
      id: Math.random().toString(36).substr(2, 9),
      isActive: true,
    }
    setAlarms((prev) => [...prev, newAlarm])
  }

  const toggleAlarm = (id: string, active: boolean) => {
     setAlarms((prev) => prev.map((a) => (a.id === id ? { ...a, isActive: active } : a)))
  }

  const removeAlarm = (id: string) => {
    setAlarms((prev) => prev.filter((a) => a.id !== id))
  }

  return (
    <AlarmContext.Provider value={{ alarms, addAlarm, toggleAlarm, removeAlarm }}>
      {children}
    </AlarmContext.Provider>
  )
}

export function useAlarms() {
  const context = useContext(AlarmContext)
  if (context === undefined) {
    throw new Error("useAlarms must be used within an AlarmProvider")
  }
  return context
}
