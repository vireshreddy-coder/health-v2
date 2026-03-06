'use client'
import { useState, useEffect } from 'react'
import { CheckCircle2, Circle, ChevronDown, ChevronUp, AlertTriangle, Dumbbell } from 'lucide-react'
import { getTodayWorkout, saveTodayWorkout, getCurrentWorkoutDay, getWorkoutHistory } from '@/lib/store'
import { getWorkoutForDay, workoutPlan } from '@/lib/workoutData'

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function WeekStrip({ history }) {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().split('T')[0]
    const log = history[key]
    days.push({ key, day: DAYS[d.getDay()], log, isToday: i === 0 })
  }
  return (
    <div className="flex justify-between gap-1">
      {days.map(({ key, day, log, isToday }) => (
        <div key={key} className="flex flex-col items-center gap-1.5 flex-1">
          <span className={`text-[10px] font-medium ${isToday ? 'text-white' : 'text-muted'}`}>{day}</span>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm
            ${log?.completed ? 'bg-accent text-black font-bold' : isToday ? 'bg-elevated border border-accent/30' : 'bg-elevated'}`}>
            {log?.completed ? '✓' : log?.workoutDay ? workoutPlan[(log.workoutDay - 1) % 6]?.emoji : ''}
          </div>
        </div>
      ))}
    </div>
  )
}

function SetRow({ set, setIdx, onUpdate }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] text-muted w-6 text-center">{setIdx + 1}</span>
      <input type="number" value={set.weight || ''} onChange={e => onUpdate({ ...set, weight: e.target.value })}
        placeholder="kg" className="text-sm text-center" style={{ width: '70px', padding: '0.375rem 0.5rem' }} />
      <span className="text-muted text-xs">×</span>
      <input type="number" value={set.reps || ''} onChange={e => onUpdate({ ...set, reps: e.target.value })}
        placeholder="reps" className="text-sm text-center" style={{ width: '70px', padding: '0.375rem 0.5rem' }} />
      <button onClick={() => onUpdate({ ...set, done: !set.done })}
        className={`ml-auto transition-colors ${set.done ? 'text-accent' : 'text-muted hover:text-white'}`}>
        {set.done ? <CheckCircle2 size={20} /> : <Circle size={20} />}
      </button>
    </div>
  )
}

function ExerciseCard({ exercise, logData, onChange }) {
  const [open, setOpen] = useState(false)
  const sets = logData?.sets || Array.from({ length: exercise.sets }, () => ({ weight: '', reps: '', done: false }))
  const doneCount = sets.filter(s => s.done).length
  const allDone = doneCount === sets.length

  function updateSet(idx, updated) {
    const newSets = [...sets]
    newSets[idx] = updated
    onChange({ ...logData, sets: newSets })
  }

  return (
    <div className={`rounded-xl border transition-all overflow-hidden ${allDone ? 'border-accent/20 bg-accent-dim' : 'border-border-subtle bg-card'}`}>
      <button className="w-full flex items-center gap-3 p-3.5 text-left" onClick={() => setOpen(!open)}>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className={`text-sm font-semibold ${allDone ? 'text-accent' : 'text-white'}`}>{exercise.name}</p>
            {allDone && <span className="text-[10px] bg-accent text-black font-bold px-1.5 py-0.5 rounded-full">Done</span>}
          </div>
          <p className="text-[11px] text-muted mt-0.5">{exercise.sets} sets · {exercise.reps} reps · rest {exercise.rest}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-[11px] text-muted">{doneCount}/{sets.length}</span>
          {open ? <ChevronUp size={15} className="text-muted" /> : <ChevronDown size={15} className="text-muted" />}
        </div>
      </button>

      {open && (
        <div className="px-3.5 pb-3.5 space-y-3 border-t border-border-subtle pt-3">
          {exercise.notes && (
            <p className="text-[11px] text-muted italic">{exercise.notes}</p>
          )}
          <div className="space-y-2">
            <div className="flex gap-2 text-[10px] text-muted ml-7">
              <span className="w-[70px] text-center">Weight (kg)</span>
              <span className="w-4" />
              <span className="w-[70px] text-center">Reps</span>
            </div>
            {sets.map((set, i) => (
              <SetRow key={i} set={set} setIdx={i} onUpdate={updated => updateSet(i, updated)} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function WorkoutPage() {
  const [workoutDay, setWorkoutDay] = useState(1)
  const [todayLog, setTodayLog]     = useState(null)
  const [history, setHistory]       = useState({})
  const [ready, setReady]           = useState(false)

  useEffect(() => {
    const wd   = getCurrentWorkoutDay()
    const tl   = getTodayWorkout() || { workoutDay: wd, completed: false, exercises: {} }
    const hist = getWorkoutHistory()
    setWorkoutDay(wd)
    setTodayLog(tl)
    setHistory(hist)
    setReady(true)
  }, [])

  function updateExercise(exId, data) {
    const updated = {
      ...todayLog,
      workoutDay,
      exercises: { ...(todayLog?.exercises || {}), [exId]: data },
    }
    setTodayLog(updated)
    saveTodayWorkout(updated)
  }

  function markComplete() {
    const updated = { ...todayLog, completed: true, completedAt: new Date().toISOString() }
    setTodayLog(updated)
    saveTodayWorkout(updated)
  }

  function switchDay(day) {
    setWorkoutDay(day)
    const existing = getTodayWorkout()
    if (!existing) saveTodayWorkout({ workoutDay: day, completed: false, exercises: {} })
  }

  if (!ready) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const workout     = getWorkoutForDay(workoutDay)
  const doneCount   = Object.values(todayLog?.exercises || {}).filter(ex =>
    ex?.sets?.every(s => s.done)
  ).length
  const totalEx     = workout.exercises.length

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── Header ── */}
      <div>
        <p className="text-muted text-sm">Workout Tracker</p>
        <h1 className="font-display text-2xl font-bold mt-0.5">Today's Session</h1>
      </div>

      {/* ── Week strip ── */}
      <div className="card">
        <p className="text-[10px] font-semibold text-muted uppercase tracking-widest mb-3">This Week</p>
        <WeekStrip history={history} />
      </div>

      {/* ── Day picker ── */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {workoutPlan.map(w => (
          <button key={w.day} onClick={() => switchDay(w.day)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border text-[11px] font-semibold transition-all ${
              workoutDay === w.day
                ? 'border-accent/30 bg-accent-dim text-accent'
                : 'border-border-subtle text-muted hover:text-white'
            }`}>
            <span>{w.emoji}</span>
            <span className="hidden sm:inline">{w.name}</span>
            <span className="sm:hidden">Day {w.day}</span>
          </button>
        ))}
      </div>

      {/* ── Workout header ── */}
      <div className="card" style={{ borderColor: workout.accentColor + '30' }}>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">{workout.emoji}</span>
              <span className="font-display font-bold text-lg" style={{ color: workout.accentColor }}>{workout.name}</span>
            </div>
            <p className="text-muted text-xs">{workout.focus}</p>
            <p className="text-muted text-xs mt-0.5">{workout.duration} · {totalEx} exercises</p>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl font-bold" style={{ color: workout.accentColor }}>{doneCount}/{totalEx}</p>
            <p className="text-[10px] text-muted">complete</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-1.5 bg-elevated rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500"
               style={{ width: `${(doneCount / totalEx) * 100}%`, background: workout.accentColor }} />
        </div>

        {/* Warning */}
        {workout.warning && (
          <div className="mt-3 flex items-start gap-2 p-3 rounded-xl bg-warm-dim border border-warm/20">
            <AlertTriangle size={14} className="text-warm flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-warm/90">{workout.warning}</p>
          </div>
        )}
      </div>

      {/* ── Exercise list ── */}
      <div className="space-y-2">
        {workout.exercises.map(ex => (
          <ExerciseCard
            key={ex.id}
            exercise={ex}
            logData={(todayLog?.exercises || {})[ex.id]}
            onChange={data => updateExercise(ex.id, data)}
          />
        ))}
      </div>

      {/* ── Mark complete ── */}
      {!todayLog?.completed ? (
        <button onClick={markComplete}
          className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
          style={{ background: workout.accentColor, color: '#07070C' }}>
          <CheckCircle2 size={17} />
          Mark Workout Complete
        </button>
      ) : (
        <div className="w-full py-3.5 rounded-xl bg-success/10 border border-success/25 text-success font-bold text-sm flex items-center justify-center gap-2">
          <CheckCircle2 size={17} />
          Workout Complete! 💪
        </div>
      )}

      <div className="h-2" />
    </div>
  )
}
