'use client'
import { useState, useEffect } from 'react'
import { Droplets, Wind, Pill, Moon, Minus, Plus, Check } from 'lucide-react'
import { getTodayLog, updateTodayLog, getSettings, getAllDailyLogs } from '@/lib/store'
import { supplementSchedule, supplementNotes } from '@/lib/workoutData'

function GlassIcon({ filled }) {
  return (
    <div className={`w-8 h-8 rounded-lg border-2 flex items-center justify-end flex-col pb-1 transition-all cursor-pointer
      ${filled ? 'border-blue bg-blue/15' : 'border-border-subtle hover:border-blue/30'}`}>
      {filled && <div className="w-4 h-3 rounded-sm bg-blue/60" />}
    </div>
  )
}

function VapeChart({ history }) {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key   = d.toISOString().split('T')[0]
    const vapes = history[key]?.vapes || 0
    const label = d.toLocaleDateString('en-AE', { weekday: 'short' })
    days.push({ key, label, vapes, isToday: i === 0 })
  }
  const maxVapes = Math.max(...days.map(d => d.vapes), 1)
  return (
    <div className="flex items-end justify-between gap-1 h-16">
      {days.map(({ key, label, vapes, isToday }) => (
        <div key={key} className="flex flex-col items-center gap-1 flex-1">
          <div className="flex-1 w-full flex items-end justify-center">
            {vapes > 0 ? (
              <div className="w-full rounded-t-md transition-all"
                   style={{
                     height: `${(vapes / maxVapes) * 40 + 4}px`,
                     background: vapes === 0 ? '#00E87A' : isToday ? '#FF5C35' : 'rgba(255,92,53,0.4)'
                   }} />
            ) : (
              <div className="w-full rounded-t-md bg-success/30" style={{ height: '6px' }} />
            )}
          </div>
          <span className={`text-[9px] font-medium ${isToday ? 'text-white' : 'text-muted'}`}>{label}</span>
        </div>
      ))}
    </div>
  )
}

export default function HabitsPage() {
  const [log, setLog]       = useState(null)
  const [settings]          = useState(() => typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('vredz_settings') || 'null') : null)
  const [history, setHist]  = useState({})
  const [ready, setReady]   = useState(false)
  const [suppNote, setSuppNote] = useState(null)

  const waterGoal = settings?.waterGoal || 12

  useEffect(() => {
    setLog(getTodayLog())
    setHist(getAllDailyLogs())
    setReady(true)
  }, [])

  function save(patch) {
    const updated = { ...log, ...patch }
    setLog(updated)
    updateTodayLog(patch)
  }

  function setWater(val) { save({ water: Math.min(Math.max(val, 0), waterGoal) }) }
  function setVapes(val) { save({ vapes: Math.max(val, 0) }) }

  function toggleSupp(name) {
    const supps = log.supplements || []
    const next  = supps.includes(name) ? supps.filter(s => s !== name) : [...supps, name]
    save({ supplements: next })
  }

  function saveSleep(field, val) {
    const sleep = { ...(log.sleep || {}), [field]: val }
    save({ sleep })
  }

  if (!ready) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const supps = log.supplements || []

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── Header ── */}
      <div>
        <p className="text-muted text-sm">Daily Habits</p>
        <h1 className="font-display text-2xl font-bold mt-0.5">Track Your Habits</h1>
      </div>

      {/* ── Water ── */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplets size={16} className="text-blue" />
            <p className="font-semibold text-sm">Water Intake</p>
          </div>
          <span className="text-sm font-bold" style={{ color: (log.water || 0) >= waterGoal ? '#00E87A' : '#4A9EFF' }}>
            {log.water || 0} / {waterGoal} glasses
          </span>
        </div>

        {/* Glass grid */}
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: waterGoal }).map((_, i) => (
            <div key={i} onClick={() => setWater(i < (log.water || 0) ? i : i + 1)}>
              <GlassIcon filled={i < (log.water || 0)} />
            </div>
          ))}
        </div>
        <p className="text-[11px] text-muted">{waterGoal} glasses ≈ 3 litres. Tap a glass to toggle.</p>

        {/* Quick buttons */}
        <div className="flex gap-2">
          <button onClick={() => setWater((log.water || 0) - 1)}
            className="flex-1 py-2 rounded-xl border border-border-subtle text-muted hover:text-white text-sm flex items-center justify-center gap-1 transition-colors">
            <Minus size={13} /> Remove
          </button>
          <button onClick={() => setWater((log.water || 0) + 1)}
            className="flex-1 py-2 rounded-xl bg-blue-dim border border-blue/20 text-blue font-semibold text-sm flex items-center justify-center gap-1 transition-colors hover:bg-blue/15">
            <Plus size={13} /> Add Glass
          </button>
        </div>
      </div>

      {/* ── Vaping ── */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wind size={16} className="text-muted" />
            <p className="font-semibold text-sm">Vaping</p>
          </div>
          {(log.vapes || 0) === 0
            ? <span className="text-xs text-success font-semibold">Clean today 🔥</span>
            : <span className="text-xs text-warm">{log.vapes} times today</span>
          }
        </div>

        {/* Counter */}
        <div className="flex items-center justify-center gap-6">
          <button onClick={() => setVapes((log.vapes || 0) - 1)}
            className="w-12 h-12 rounded-xl border border-border-subtle flex items-center justify-center hover:border-white/15 transition-colors">
            <Minus size={18} className="text-muted" />
          </button>
          <div className="text-center">
            <span className="font-display text-4xl font-bold">{log.vapes || 0}</span>
            <p className="text-[11px] text-muted">times today</p>
          </div>
          <button onClick={() => setVapes((log.vapes || 0) + 1)}
            className="w-12 h-12 rounded-xl border border-warm/25 bg-warm-dim flex items-center justify-center hover:bg-warm/15 transition-colors">
            <Plus size={18} className="text-warm" />
          </button>
        </div>

        {/* Weekly chart */}
        <div>
          <p className="text-[10px] text-muted uppercase tracking-widest mb-2">Last 7 Days</p>
          <VapeChart history={history} />
        </div>

        <p className="text-[11px] text-muted">Goal: zero. Every clean day counts. You've got this.</p>
      </div>

      {/* ── Supplements ── */}
      <div className="card space-y-4">
        <div className="flex items-center gap-2">
          <Pill size={16} className="text-accent" />
          <p className="font-semibold text-sm">Supplements</p>
        </div>

        {Object.entries(supplementSchedule).map(([timing, items]) => (
          <div key={timing}>
            <p className="text-[10px] font-semibold text-muted uppercase tracking-widest mb-2 capitalize">
              {timing === 'optional' ? '⚡ Optional / NAD+' : timing === 'workout' ? '🏋️ Workout' : timing === 'night' ? '🌙 Night' : '☀️ Morning'}
            </p>
            <div className="space-y-1.5">
              {items.map(name => {
                const done = supps.includes(name)
                return (
                  <div key={name}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      done ? 'bg-accent-dim border-accent/20' : 'bg-elevated border-border-subtle hover:border-white/10'
                    }`}
                    onClick={() => toggleSupp(name)}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      done ? 'bg-accent' : 'border border-muted'
                    }`}>
                      {done && <Check size={11} className="text-black font-bold" strokeWidth={3} />}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${done ? 'text-accent' : 'text-white/80'}`}>{name}</p>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); setSuppNote(suppNote === name ? null : name) }}
                      className="text-[10px] text-muted hover:text-white px-2 py-0.5 rounded-full border border-border-subtle">
                      ?
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {suppNote && supplementNotes[suppNote] && (
          <div className="p-3 rounded-xl bg-elevated border border-border-subtle animate-slide-up">
            <p className="text-xs font-semibold text-accent mb-1">{suppNote}</p>
            <p className="text-[11px] text-muted leading-relaxed">{supplementNotes[suppNote]}</p>
          </div>
        )}
      </div>

      {/* ── Sleep ── */}
      <div className="card space-y-4">
        <div className="flex items-center gap-2">
          <Moon size={16} className="text-purple-400" />
          <p className="font-semibold text-sm">Sleep</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[11px] text-muted mb-1.5">Bedtime</p>
            <input type="time" value={log.sleep?.bedtime || '02:00'}
              onChange={e => saveSleep('bedtime', e.target.value)} />
          </div>
          <div>
            <p className="text-[11px] text-muted mb-1.5">Wake time</p>
            <input type="time" value={log.sleep?.wakeTime || '09:30'}
              onChange={e => saveSleep('wakeTime', e.target.value)} />
          </div>
        </div>

        {log.sleep?.bedtime && log.sleep?.wakeTime && (() => {
          const [bh, bm] = log.sleep.bedtime.split(':').map(Number)
          const [wh, wm] = log.sleep.wakeTime.split(':').map(Number)
          let hours = (wh + 24 - bh) % 24 + (wm - bm) / 60
          if (hours < 0) hours += 24
          return (
            <p className="text-[11px] text-muted">
              {hours.toFixed(1)} hours sleep ·{' '}
              <span className={hours >= 7.5 ? 'text-success' : hours >= 6 ? 'text-warm' : 'text-danger'}>
                {hours >= 7.5 ? 'Great 🌙' : hours >= 6 ? 'Okay' : 'Too little'}
              </span>
            </p>
          )
        })()}

        <p className="text-[11px] text-muted">Magnesium before bed improves deep sleep quality.</p>
      </div>

      <div className="h-2" />
    </div>
  )
}
