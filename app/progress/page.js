'use client'
import { useState, useEffect } from 'react'
import { TrendingDown, TrendingUp, Scale, Ruler, Smile, Plus } from 'lucide-react'
import { getProgress, addProgress, getSettings } from '@/lib/store'

// Simple line chart using SVG
function LineChart({ data, color, valueKey, label, unit }) {
  if (!data || data.length < 2) return (
    <div className="flex items-center justify-center h-32 text-muted text-sm">
      Log more data to see chart
    </div>
  )
  const vals   = data.map(d => d[valueKey]).filter(Boolean)
  const min    = Math.min(...vals) - 1
  const max    = Math.max(...vals) + 1
  const range  = max - min || 1
  const W      = 300
  const H      = 100
  const pad    = 8
  const xStep  = (W - pad * 2) / (data.length - 1)

  const points = data.map((d, i) => {
    const x = pad + i * xStep
    const y = H - pad - ((d[valueKey] - min) / range) * (H - pad * 2)
    return [x, d[valueKey] ? y : null]
  }).filter(p => p[1] !== null)

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ')
  const areaD = `${pathD} L ${points[points.length-1][0]} ${H} L ${points[0][0]} ${H} Z`

  const last  = vals[vals.length - 1]
  const first = vals[0]
  const diff  = last - first

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-muted uppercase tracking-widest">{label}</p>
        <div className="flex items-center gap-1">
          {diff < 0 ? <TrendingDown size={12} className="text-success" /> : diff > 0 ? <TrendingUp size={12} className="text-warm" /> : null}
          <span className={`text-xs font-semibold ${diff < 0 ? 'text-success' : diff > 0 ? 'text-warm' : 'text-muted'}`}>
            {diff === 0 ? 'No change' : `${diff > 0 ? '+' : ''}${diff.toFixed(1)} ${unit}`}
          </span>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: '100px' }}>
        <defs>
          <linearGradient id={`grad_${valueKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaD} fill={`url(#grad_${valueKey})`} />
        <path d={pathD} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {points.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.5" fill={color} />
        ))}
      </svg>
      <div className="flex justify-between text-[9px] text-muted">
        <span>{data[0]?.date?.slice(5)}</span>
        <span className="font-bold text-white">{last}{unit} now</span>
        <span>{data[data.length-1]?.date?.slice(5)}</span>
      </div>
    </div>
  )
}

const MOOD_LABELS = ['😴', '😐', '🙂', '😄', '🔥']
const ENERGY_LABELS = ['💀', '😪', '😐', '⚡', '🚀']

export default function ProgressPage() {
  const [entries, setEntries] = useState([])
  const [settings, setSettings] = useState(null)
  const [form, setForm] = useState({ weight: '', waist: '', mood: '', energy: '' })
  const [saved, setSaved] = useState(false)
  const [ready, setReady] = useState(false)
  const [tab, setTab] = useState('log')

  useEffect(() => {
    const p = getProgress()
    const s = getSettings()
    setEntries(p)
    setSettings(s)
    // Pre-fill today's data if exists
    const today = new Date().toISOString().split('T')[0]
    const todayEntry = p.find(e => e.date === today)
    if (todayEntry) setForm({
      weight: todayEntry.weight?.toString() || '',
      waist:  todayEntry.waist?.toString()  || '',
      mood:   todayEntry.mood?.toString()   || '',
      energy: todayEntry.energy?.toString() || '',
    })
    setReady(true)
  }, [])

  function saveEntry() {
    const entry = {
      weight: parseFloat(form.weight) || null,
      waist:  parseFloat(form.waist)  || null,
      mood:   parseInt(form.mood)     || null,
      energy: parseInt(form.energy)   || null,
    }
    if (!entry.weight && !entry.waist && !entry.mood && !entry.energy) return
    addProgress(entry)
    setEntries(getProgress())
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!ready) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const latestWeight = [...entries].reverse().find(e => e.weight)?.weight
  const startWeight  = settings?.startWeight || 85
  const weightLost   = startWeight - (latestWeight || startWeight)
  const toGoal       = (latestWeight || startWeight) - (settings?.targetWeight || 78)
  const weightData   = entries.filter(e => e.weight).slice(-30)
  const waistData    = entries.filter(e => e.waist).slice(-30)

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── Header ── */}
      <div>
        <p className="text-muted text-sm">Progress Tracker</p>
        <h1 className="font-display text-2xl font-bold mt-0.5">Your Progress</h1>
      </div>

      {/* ── Stats summary ── */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card text-center">
          <p className="text-[10px] text-muted uppercase tracking-wide mb-1">Current</p>
          <p className="font-display text-xl font-bold">{latestWeight || startWeight}<span className="text-xs text-muted ml-0.5">kg</span></p>
        </div>
        <div className="card text-center">
          <p className="text-[10px] text-muted uppercase tracking-wide mb-1">Lost</p>
          <p className="font-display text-xl font-bold text-success">{weightLost > 0 ? weightLost.toFixed(1) : '0'}<span className="text-xs text-muted ml-0.5">kg</span></p>
        </div>
        <div className="card text-center">
          <p className="text-[10px] text-muted uppercase tracking-wide mb-1">To Goal</p>
          <p className="font-display text-xl font-bold text-accent">{toGoal > 0 ? toGoal.toFixed(1) : '✓'}<span className="text-xs text-muted ml-0.5">{toGoal > 0 ? 'kg' : ''}</span></p>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 p-1 bg-elevated rounded-xl">
        {[['log', 'Log Today'], ['charts', 'Charts'], ['history', 'History']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${tab === id ? 'bg-card text-white shadow' : 'text-muted hover:text-white'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* ── Log Today ── */}
      {tab === 'log' && (
        <div className="space-y-4 animate-fade-in">
          <div className="card space-y-4">
            <p className="text-[10px] font-semibold text-muted uppercase tracking-widest">Log Today's Measurements</p>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] text-muted flex items-center gap-1.5 mb-1.5">
                  <Scale size={11} /> Weight (kg)
                </label>
                <input type="number" step="0.1" value={form.weight}
                  onChange={e => setForm(p => ({ ...p, weight: e.target.value }))} placeholder="85.0" />
              </div>
              <div>
                <label className="text-[11px] text-muted flex items-center gap-1.5 mb-1.5">
                  <Ruler size={11} /> Waist (cm)
                </label>
                <input type="number" step="0.5" value={form.waist}
                  onChange={e => setForm(p => ({ ...p, waist: e.target.value }))} placeholder="90.0" />
              </div>
            </div>

            {/* Mood */}
            <div>
              <p className="text-[11px] text-muted mb-2">Mood today</p>
              <div className="flex gap-2">
                {MOOD_LABELS.map((emoji, i) => (
                  <button key={i} onClick={() => setForm(p => ({ ...p, mood: (i + 1).toString() }))}
                    className={`flex-1 py-2 rounded-xl text-xl transition-all border ${
                      form.mood === (i + 1).toString() ? 'bg-accent-dim border-accent/30' : 'border-border-subtle hover:border-white/15'
                    }`}>
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Energy */}
            <div>
              <p className="text-[11px] text-muted mb-2">Energy level</p>
              <div className="flex gap-2">
                {ENERGY_LABELS.map((emoji, i) => (
                  <button key={i} onClick={() => setForm(p => ({ ...p, energy: (i + 1).toString() }))}
                    className={`flex-1 py-2 rounded-xl text-xl transition-all border ${
                      form.energy === (i + 1).toString() ? 'bg-accent-dim border-accent/30' : 'border-border-subtle hover:border-white/15'
                    }`}>
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={saveEntry}
              className="w-full py-3 rounded-xl bg-accent text-black font-bold text-sm flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors">
              <Plus size={15} />
              {saved ? 'Saved! ✓' : 'Save Entry'}
            </button>
          </div>
        </div>
      )}

      {/* ── Charts ── */}
      {tab === 'charts' && (
        <div className="space-y-5 animate-fade-in">
          <div className="card">
            <LineChart data={weightData} color="#B8FF00" valueKey="weight" label="Weight" unit="kg" />
          </div>
          <div className="card">
            <LineChart data={waistData} color="#FF5C35" valueKey="waist" label="Waist Circumference" unit="cm" />
          </div>

          {/* Mood/energy */}
          {entries.filter(e => e.mood || e.energy).length > 1 && (
            <div className="card">
              <p className="text-[10px] text-muted uppercase tracking-widest mb-3">Mood & Energy</p>
              <div className="flex gap-4 overflow-x-auto pb-1">
                {entries.slice(-14).map(e => (
                  <div key={e.date} className="flex flex-col items-center gap-1 flex-shrink-0">
                    <span className="text-lg">{MOOD_LABELS[(e.mood || 3) - 1]}</span>
                    <span className="text-[9px] text-muted">{e.date?.slice(5)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── History ── */}
      {tab === 'history' && (
        <div className="space-y-2 animate-fade-in">
          {[...entries].reverse().slice(0, 30).map(e => (
            <div key={e.date} className="card flex items-center justify-between">
              <span className="text-xs text-muted">{new Date(e.date).toLocaleDateString('en-AE', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
              <div className="flex items-center gap-4">
                {e.weight && <span className="text-sm font-semibold">{e.weight} kg</span>}
                {e.waist  && <span className="text-sm text-muted">{e.waist} cm</span>}
                {e.mood   && <span>{MOOD_LABELS[e.mood - 1]}</span>}
                {e.energy && <span>{ENERGY_LABELS[e.energy - 1]}</span>}
              </div>
            </div>
          ))}
          {entries.length === 0 && (
            <p className="text-center text-muted text-sm py-8">No entries yet. Start logging above.</p>
          )}
        </div>
      )}

      <div className="h-2" />
    </div>
  )
}
