"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Plus, Bell, Settings, Clock, Timer, Moon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"

interface Alarm {
  id: string
  time: string
  label: string
  isActive: boolean
  days: string[]
}

export function AlarmApp() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [alarms, setAlarms] = useState<Alarm[]>([
    { id: "1", time: "07:30", label: "Morning Routine", isActive: true, days: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
    { id: "2", time: "08:15", label: "Work Prep", isActive: false, days: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
    { id: "3", time: "10:00", label: "Gym Session", isActive: true, days: ["Sat", "Sun"] },
  ])

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const toggleAlarm = (id: string) => {
    setAlarms((prev) => prev.map((a) => (a.id === id ? { ...a, isActive: !a.isActive } : a)))
  }

  return (
    <div className="relative w-full max-w-[400px] h-[844px] bg-black text-white rounded-[3rem] overflow-hidden border-8 border-neutral-900 shadow-2xl flex flex-col font-sans">
      {/* Status Bar */}
      <div className="h-12 flex justify-between items-center px-8 pt-4">
        <span className="text-sm font-semibold tracking-tight">
          {currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}
        </span>
        <div className="flex gap-1.5 items-center">
          <div className="w-4 h-4 rounded-full border border-white/20" />
          <div className="w-4 h-4 rounded-full border border-white/20" />
          <div className="w-6 h-3 rounded-sm border border-white/20 relative">
            <div className="absolute left-0.5 top-0.5 bottom-0.5 right-1.5 bg-white rounded-[1px]" />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="px-6 py-8 flex justify-between items-end">
        <h1 className="text-4xl font-bold tracking-tight">Alarms</h1>
        <Button variant="ghost" size="icon" className="rounded-full bg-neutral-900 w-10 h-10 hover:bg-neutral-800">
          <Plus className="w-5 h-5 text-primary" />
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-6 space-y-4 pb-24">
        {alarms.map((alarm) => (
          <div
            key={alarm.id}
            className={cn(
              "group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 border border-transparent",
              alarm.isActive ? "bg-neutral-900/50 border-neutral-800" : "bg-neutral-950/30 opacity-60",
            )}
          >
            {/* Background Blur Effect inspired by Radio Alice design */}
            {alarm.isActive && (
              <div className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity">
                <div className="absolute top-[-50%] left-[-20%] w-[140%] h-[200%] bg-[radial-gradient(circle,oklch(0.6_0.25_25)_0%,transparent_70%)] blur-3xl animate-pulse" />
              </div>
            )}

            <div className="relative z-10 flex justify-between items-center">
              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-light tracking-tighter leading-none">{alarm.time}</span>
                </div>
                <div className="flex flex-col gap-0.5 mt-2">
                  <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {alarm.label}
                  </span>
                  <span className="text-[10px] text-muted-foreground/60">{alarm.days.join(", ")}</span>
                </div>
              </div>
              <Switch
                checked={alarm.isActive}
                onCheckedChange={() => toggleAlarm(alarm.id)}
                className="data-[state=checked]:bg-primary"
              />
            </div>
          </div>
        ))}

        {/* Minimalist Clock Display */}
        <div className="pt-8 pb-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900/50 rounded-full border border-neutral-800/50">
            <Moon className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-medium tracking-wider uppercase text-muted-foreground">
              Sleep Mode Active
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-black/80 backdrop-blur-xl border-t border-white/5 px-8 flex justify-between items-center">
        <NavItem icon={<Clock className="w-5 h-5" />} label="World" active />
        <NavItem icon={<Bell className="w-5 h-5" />} label="Alarm" active />
        <NavItem icon={<Timer className="w-5 h-5" />} label="Timer" />
        <NavItem icon={<Settings className="w-5 h-5" />} label="Setup" />
      </div>

      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl" />
    </div>
  )
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button
      className={cn(
        "flex flex-col items-center gap-1 transition-colors",
        active ? "text-primary" : "text-neutral-600 hover:text-neutral-400",
      )}
    >
      {icon}
      <span className="text-[9px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  )
}
