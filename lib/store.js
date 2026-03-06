// lib/store.js — all localStorage read/write utilities

const TODAY = () => new Date().toISOString().split('T')[0]

// ─── Generic ────────────────────────────────────────────────
export function getItem(key, fallback = null) {
  if (typeof window === 'undefined') return fallback
  try {
    const v = localStorage.getItem(key)
    return v !== null ? JSON.parse(v) : fallback
  } catch { return fallback }
}

export function setItem(key, value) {
  if (typeof window === 'undefined') return
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}

// ─── Daily log (meals, water, vapes, sleep, supplements) ────
export function getTodayLog() {
  const logs = getItem('vredz_daily_logs', {})
  return logs[TODAY()] || { meals: [], water: 0, vapes: 0, sleep: null, supplements: [] }
}

export function updateTodayLog(patch) {
  const logs = getItem('vredz_daily_logs', {})
  logs[TODAY()] = { ...getTodayLog(), ...patch }
  setItem('vredz_daily_logs', logs)
}

export function getAllDailyLogs() {
  return getItem('vredz_daily_logs', {})
}

// ─── Workout logs ────────────────────────────────────────────
export function getTodayWorkout() {
  const logs = getItem('vredz_workout_logs', {})
  return logs[TODAY()] || null
}

export function saveTodayWorkout(data) {
  const logs = getItem('vredz_workout_logs', {})
  logs[TODAY()] = data
  setItem('vredz_workout_logs', logs)
}

export function getWorkoutHistory() {
  return getItem('vredz_workout_logs', {})
}

// Next workout day cycles through 1-6 based on completed days
export function getCurrentWorkoutDay() {
  const history = getWorkoutHistory()
  // Check if today already has a planned day
  const todayLog = history[TODAY()]
  if (todayLog?.workoutDay) return todayLog.workoutDay
  // Count completed days to figure out rotation
  const completedCount = Object.values(history).filter(w => w?.completed).length
  return (completedCount % 6) + 1
}

// ─── Progress entries ────────────────────────────────────────
export function getProgress() {
  return getItem('vredz_progress', [])
}

export function addProgress(entry) {
  const list = getProgress()
  const today = TODAY()
  const idx = list.findIndex(p => p.date === today)
  if (idx >= 0) list[idx] = { ...list[idx], ...entry, date: today }
  else list.push({ ...entry, date: today })
  setItem('vredz_progress', list.sort((a, b) => a.date.localeCompare(b.date)))
}

// ─── Settings ────────────────────────────────────────────────
export function getSettings() {
  return getItem('vredz_settings', {
    calorieGoal: 1900,
    proteinGoal: 160,
    waterGoal:   12,   // glasses (250 ml each ≈ 3 L)
    startWeight: 85,
    targetWeight: 78,
    name: 'Vredz',
  })
}

export function updateSettings(patch) {
  setItem('vredz_settings', { ...getSettings(), ...patch })
}

// ─── Macro helpers ───────────────────────────────────────────
export function calcMacros(meals = []) {
  return meals.reduce(
    (acc, m) => ({
      calories: acc.calories + (m.calories || 0),
      protein:  acc.protein  + (m.protein  || 0),
      carbs:    acc.carbs    + (m.carbs    || 0),
      fat:      acc.fat      + (m.fat      || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  )
}

// ─── Last N days ─────────────────────────────────────────────
export function getLastNDays(n) {
  const logs = getAllDailyLogs()
  const result = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().split('T')[0]
    const label = d.toLocaleDateString('en-AE', { weekday: 'short', day: 'numeric' })
    result.push({ date: key, label, ...(logs[key] || {}) })
  }
  return result
}

// ─── Streak ──────────────────────────────────────────────────
export function getWorkoutStreak() {
  const history = getWorkoutHistory()
  let streak = 0
  for (let i = 0; i < 30; i++) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().split('T')[0]
    if (history[key]?.completed) streak++
    else if (i > 0) break
  }
  return streak
}
