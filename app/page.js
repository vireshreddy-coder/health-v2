'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Droplets, Dumbbell, ChevronRight, Pill, Flame, BookOpen } from 'lucide-react'
import { getTodayLog, updateTodayLog, getSettings, calcMacros, getCurrentWorkoutDay, getWorkoutStreak } from '@/lib/store'
import { getWorkoutForDay } from '@/lib/workoutData'

// ── Progress Ring ────────────────────────────────────────────
function Ring({ value, max, color, size = 80, sw = 7, children }) {
  const r = (size - sw) / 2
  const circ = 2 * Math.PI * r
  const pct = Math.min(value / Math.max(max, 1), 1)
  const offset = circ * (1 - pct)
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke="rgba(255,255,255,0.06)" strokeWidth={sw} />
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth={sw} strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          className="ring-fill" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-0">
        {children}
      </div>
    </div>
  )
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return '☀️ Good morning'
  if (h < 17) return '👊 Good afternoon'
  return '🌙 Good evening'
}

function todayLabel() {
  return new Date().toLocaleDateString('en-AE', { weekday: 'long', day: 'numeric', month: 'long' })
}

const MORNING_SUPPS  = ['D3', 'Multivitamin', 'Ashwagandha', 'Collagen Peptides', 'Creatine (5g)']
const NIGHT_SUPPS    = ['Magnesium']

export default function Dashboard() {
  const [log, setLog]           = useState(null)
  const [settings, setSettings] = useState(null)
  const [workoutDay, setWday]   = useState(1)
  const [streak, setStreak]     = useState(0)
  const [ready, setReady]       = useState(false)

  useEffect(() => {
    setSettings(getSettings())
    const l = getTodayLog()
    setLog(l)
    setWday(getCurrentWorkoutDay())
    setStreak(getWorkoutStreak())
    setReady(true)
  }, [])

  if (!ready) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const macros       = calcMacros(log.meals || [])
  const calLeft      = Math.max(settings.calorieGoal - macros.calories, 0)
  const protLeft     = Math.max(settings.proteinGoal - macros.protein, 0)
  const waterDone    = log.water || 0
  const workout      = getWorkoutForDay(workoutDay)
  const hour         = new Date().getHours()
  const showMorning  = hour >= 7  && hour < 14
  const showNight    = hour >= 20

  function addWater() {
    const next = Math.min(waterDone + 1, settings.waterGoal)
    const updated = { ...log, water: next }
    setLog(updated)
    updateTodayLog({ water: next })
  }

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── Header ── */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-muted text-sm">{todayLabel()}</p>
          <h1 className="font-display text-[1.6rem] font-bold leading-tight mt-0.5">
            {greeting()}, Vredz
          </h1>
        </div>
        {streak > 1 && (
          <div className="flex items-center gap-1.5 bg-warm-dim border border-warm/20 rounded-full px-3 py-1.5">
            <Flame size={13} className="text-warm" />
            <span className="text-xs text-warm font-semibold">{streak} day streak</span>
          </div>
        )}
      </div>

      {/* ── Macro rings ── */}
      <div className="card space-y-4">
        <p className="text-muted text-[10px] font-semibold uppercase tracking-widest">Today's Macros</p>
        <div className="flex justify-around">
          {/* Calories */}
          <div className="flex flex-col items-center gap-2">
            <Ring value={macros.calories} max={settings.calorieGoal} color="#FF5C35" size={80}>
              <span className="text-[13px] font-bold leading-none text-white">{macros.calories}</span>
              <span className="text-[8px] text-muted uppercase tracking-wide">kcal</span>
            </Ring>
            <div className="text-center">
              <p className="text-[10px] text-muted">{calLeft > 0 ? `${calLeft} remaining` : '✓ At goal'}</p>
              <p className="text-[10px] text-white/40">goal {settings.calorieGoal}</p>
            </div>
          </div>
          {/* Protein */}
          <div className="flex flex-col items-center gap-2">
            <Ring value={macros.protein} max={settings.proteinGoal} color="#B8FF00" size={80}>
              <span className="text-[13px] font-bold leading-none text-white">{macros.protein}g</span>
              <span className="text-[8px] text-muted uppercase tracking-wide">protein</span>
            </Ring>
            <div className="text-center">
              <p className="text-[10px] text-muted">{protLeft > 0 ? `${protLeft}g remaining` : '✓ Hit it!'}</p>
              <p className="text-[10px] text-white/40">goal {settings.proteinGoal}g</p>
            </div>
          </div>
          {/* Water */}
          <div className="flex flex-col items-center gap-2">
            <Ring value={waterDone} max={settings.waterGoal} color="#4A9EFF" size={80}>
              <span className="text-[13px] font-bold leading-none text-white">{waterDone}</span>
              <span className="text-[8px] text-muted uppercase tracking-wide">glasses</span>
            </Ring>
            <div className="text-center">
              <p className="text-[10px] text-muted">{settings.waterGoal - waterDone} remaining</p>
              <p className="text-[10px] text-white/40">goal {settings.waterGoal} (~3L)</p>
            </div>
          </div>
        </div>

        {/* Macro split bar */}
        {macros.calories > 0 && (
          <div className="space-y-1.5 pt-1 border-t border-border-subtle">
            <div className="flex h-1.5 rounded-full overflow-hidden gap-0.5">
              <div className="bg-accent rounded-full" style={{ flex: macros.protein * 4 }} />
              <div className="bg-blue rounded-full"   style={{ flex: macros.carbs   * 4 }} />
              <div className="bg-warm rounded-full"   style={{ flex: macros.fat     * 9 }} />
            </div>
            <div className="flex justify-between text-[9px] text-muted">
              <span className="text-accent/70">Protein {macros.protein}g</span>
              <span className="text-blue/70">Carbs {macros.carbs}g</span>
              <span className="text-warm/70">Fat {macros.fat}g</span>
            </div>
          </div>
        )}
      </div>

      {/* ── Quick Actions ── */}
      <div className="grid grid-cols-3 gap-3">
        <Link href="/meals" className="card flex flex-col items-center gap-2 py-4 hover:border-warm/30 transition-colors group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-warm-dim flex items-center justify-center group-hover:bg-warm/20 transition-colors">
            <Plus size={18} className="text-warm" />
          </div>
          <span className="text-[11px] text-muted font-medium">Log Meal</span>
        </Link>

        <button onClick={addWater} className="card flex flex-col items-center gap-2 py-4 hover:border-blue/30 transition-colors group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-blue-dim flex items-center justify-center group-hover:bg-blue/20 transition-colors">
            <Droplets size={18} className="text-blue" />
          </div>
          <span className="text-[11px] text-muted font-medium">+1 Water</span>
        </button>

        <Link href="/workout" className="card flex flex-col items-center gap-2 py-4 hover:border-accent/30 transition-colors group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-accent-dim flex items-center justify-center group-hover:bg-accent/20 transition-colors">
            <Dumbbell size={18} className="text-accent" />
          </div>
          <span className="text-[11px] text-muted font-medium">Workout</span>
        </Link>
      </div>

      {/* ── Today's Workout ── */}
      <Link href="/workout">
        <div className="card hover:border-white/10 transition-colors cursor-pointer"
             style={{ borderColor: workout.accentColor + '25' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                   style={{ background: workout.accentColor + '18' }}>
                {workout.emoji}
              </div>
              <div>
                <p className="text-[10px] text-muted uppercase tracking-wide">Today's Workout — Day {workoutDay}</p>
                <p className="font-display font-bold text-sm mt-0.5">{workout.name}</p>
                <p className="text-[11px] text-muted mt-0.5">{workout.focus} · {workout.duration}</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted flex-shrink-0" />
          </div>
        </div>
      </Link>

      {/* ── Supplement reminder ── */}
      {(showMorning || showNight) && (
        <div className="card border-accent/15">
          <div className="flex items-center gap-2 mb-3">
            <Pill size={14} className="text-accent" />
            <p className="text-[10px] font-semibold text-muted uppercase tracking-widest">
              {showMorning ? 'Morning Stack' : 'Night Stack'}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(showMorning ? MORNING_SUPPS : NIGHT_SUPPS).map(s => (
              <span key={s} className="text-[11px] bg-elevated px-2.5 py-1 rounded-full text-white/70 border border-border-subtle">{s}</span>
            ))}
          </div>
          {showMorning && (
            <p className="text-[10px] text-muted mt-2">Take with your morning coffee ☕</p>
          )}
        </div>
      )}

      {/* ── Recent Meals ── */}
      {log.meals?.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-semibold text-muted uppercase tracking-widest">Today's Meals</p>
            <Link href="/meals" className="text-[11px] text-accent font-medium">See all →</Link>
          </div>
          <div className="space-y-2.5">
            {log.meals.slice(-4).map((meal, i) => (
              <div key={i} className="flex items-center justify-between gap-2">
                <span className="text-sm text-white/80 truncate">{meal.emoji} {meal.name}</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[11px] text-accent font-medium">{meal.protein}g</span>
                  <span className="text-[11px] text-muted">{meal.calories} cal</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Vaping / Habits nudge ── */}
      <Link href="/habits">
        <div className="card hover:border-white/10 transition-colors cursor-pointer">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-muted uppercase tracking-widest">Vaping today</p>
              <p className="font-display font-bold text-lg mt-0.5">{log.vapes || 0}×</p>
              {(log.vapes || 0) === 0
                ? <p className="text-[11px] text-success mt-0.5">Clean day — keep it up 🔥</p>
                : <p className="text-[11px] text-muted mt-0.5">Tap to log habits</p>
              }
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🚭</span>
              <ChevronRight size={16} className="text-muted" />
            </div>
          </div>
        </div>
      </Link>

      {/* ── Plan link ── */}
      <Link href="/plan">
        <div className="card hover:border-accent/20 transition-colors cursor-pointer flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen size={16} className="text-accent" />
            <div>
              <p className="text-sm font-medium">Plan & Guide</p>
              <p className="text-[11px] text-muted">Full workout plan, meal ideas & supplement guide</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-muted" />
        </div>
      </Link>

      <div className="h-2" />
    </div>
  )
}
