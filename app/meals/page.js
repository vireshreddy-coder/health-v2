'use client'
import { useState, useEffect } from 'react'
import { Search, Plus, X, Sparkles, ChevronDown, Trash2 } from 'lucide-react'
import { getTodayLog, updateTodayLog, getSettings, calcMacros } from '@/lib/store'
import { mealDatabase, mealCategories } from '@/lib/mealData'

function MacroBar({ label, value, goal, color }) {
  const pct = Math.min((value / Math.max(goal, 1)) * 100, 100)
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px]">
        <span className="text-muted">{label}</span>
        <span style={{ color }}>{value} / {goal}</span>
      </div>
      <div className="h-1.5 bg-elevated rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  )
}

export default function MealsPage() {
  const [log, setLog]               = useState(null)
  const [settings, setSettings]     = useState(null)
  const [search, setSearch]         = useState('')
  const [category, setCategory]     = useState('all')
  const [aiLoading, setAiLoading]   = useState(false)
  const [aiSuggestions, setAiSugg]  = useState([])
  const [showCustom, setShowCustom] = useState(false)
  const [custom, setCustom]         = useState({ name: '', emoji: '🍽️', calories: '', protein: '', carbs: '', fat: '' })
  const [ready, setReady]           = useState(false)
  const [toast, setToast]           = useState('')

  useEffect(() => {
    setSettings(getSettings())
    setLog(getTodayLog())
    setReady(true)
  }, [])

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2000)
  }

  function addMeal(meal) {
    const updated = { ...log, meals: [...(log.meals || []), { ...meal, addedAt: Date.now() }] }
    setLog(updated)
    updateTodayLog({ meals: updated.meals })
    showToast(`Added ${meal.name.split(' ')[0]} ✓`)
  }

  function removeMeal(idx) {
    const meals = [...(log.meals || [])]
    meals.splice(idx, 1)
    const updated = { ...log, meals }
    setLog(updated)
    updateTodayLog({ meals })
  }

  function addCustomMeal() {
    if (!custom.name || !custom.calories) return
    addMeal({
      id: 'custom_' + Date.now(),
      name: custom.name,
      emoji: custom.emoji || '🍽️',
      category: 'custom',
      calories: parseInt(custom.calories) || 0,
      protein:  parseInt(custom.protein)  || 0,
      carbs:    parseInt(custom.carbs)    || 0,
      fat:      parseInt(custom.fat)      || 0,
    })
    setCustom({ name: '', emoji: '🍽️', calories: '', protein: '', carbs: '', fat: '' })
    setShowCustom(false)
  }

  async function getAiSuggestions() {
    if (!settings) return
    const macros     = calcMacros(log.meals || [])
    const remCal     = Math.max(settings.calorieGoal - macros.calories, 0)
    const remProtein = Math.max(settings.proteinGoal  - macros.protein,  0)
    setAiLoading(true)
    setAiSugg([])
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ remainingCalories: remCal, remainingProtein: remProtein }),
      })
      const data = await res.json()
      if (data.suggestions) setAiSugg(data.suggestions)
      else setAiSugg([{ name: 'AI not configured', why: 'Add ANTHROPIC_API_KEY to your Vercel env vars.', calories: 0, protein: 0 }])
    } catch {
      setAiSugg([{ name: 'Could not connect', why: 'Check that ANTHROPIC_API_KEY is set in Vercel.', calories: 0, protein: 0 }])
    }
    setAiLoading(false)
  }

  if (!ready) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const macros  = calcMacros(log.meals || [])
  const calLeft = Math.max(settings.calorieGoal - macros.calories, 0)

  const filtered = mealDatabase.filter(m => {
    const matchCat = category === 'all' || m.category === category
    const matchQ   = !search || m.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchQ
  })

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── Header ── */}
      <div>
        <p className="text-muted text-sm">Meal Tracker</p>
        <h1 className="font-display text-2xl font-bold mt-0.5">Log Your Meals</h1>
      </div>

      {/* ── Daily macros summary ── */}
      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-muted uppercase tracking-widest">Today</span>
          <span className="text-xs text-muted">{calLeft > 0 ? `${calLeft} kcal remaining` : 'At calorie goal ✓'}</span>
        </div>
        <MacroBar label="Calories" value={macros.calories} goal={settings.calorieGoal} color="#FF5C35" />
        <MacroBar label="Protein"  value={macros.protein}  goal={settings.proteinGoal}  color="#B8FF00" />
        <MacroBar label="Carbs"    value={macros.carbs}    goal={Math.round(settings.calorieGoal * 0.3 / 4)} color="#4A9EFF" />
        <MacroBar label="Fat"      value={macros.fat}      goal={Math.round(settings.calorieGoal * 0.25 / 9)} color="#9B6DFF" />
      </div>

      {/* ── AI suggest button ── */}
      <button onClick={getAiSuggestions} disabled={aiLoading}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-accent/25 bg-accent-dim text-accent font-semibold text-sm hover:bg-accent/15 transition-colors disabled:opacity-50">
        <Sparkles size={15} className={aiLoading ? 'animate-pulse-soft' : ''} />
        {aiLoading ? 'Getting AI suggestions…' : `Suggest meals for ${calLeft} kcal & ${Math.max(settings.proteinGoal - macros.protein, 0)}g protein`}
      </button>

      {/* ── AI suggestions ── */}
      {aiSuggestions.length > 0 && (
        <div className="card border-accent/20 space-y-3">
          <p className="text-[10px] font-semibold text-accent uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles size={11} /> AI Suggestions
          </p>
          {aiSuggestions.map((s, i) => (
            <div key={i} className="flex items-start justify-between gap-3 pb-3 border-b border-border-subtle last:border-0 last:pb-0">
              <div className="flex-1">
                <p className="text-sm font-medium">{s.name}</p>
                <p className="text-[11px] text-muted mt-0.5">{s.why}</p>
                {s.calories > 0 && <p className="text-[11px] text-accent mt-1">{s.calories} kcal · {s.protein}g protein</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Today's meals logged ── */}
      {log.meals?.length > 0 && (
        <div className="card space-y-3">
          <p className="text-[10px] font-semibold text-muted uppercase tracking-widest">Today's Log</p>
          {log.meals.map((meal, i) => (
            <div key={i} className="flex items-center gap-2 group">
              <span className="text-xl flex-shrink-0">{meal.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{meal.name}</p>
                <p className="text-[11px] text-muted">
                  {meal.calories} kcal · <span className="text-accent">{meal.protein}g protein</span> · {meal.carbs}g carbs · {meal.fat}g fat
                </p>
              </div>
              <button onClick={() => removeMeal(i)} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-danger/10">
                <Trash2 size={13} className="text-danger" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ── Add custom meal ── */}
      <button onClick={() => setShowCustom(!showCustom)}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-border-subtle text-muted text-sm hover:text-white hover:border-white/15 transition-colors">
        <Plus size={15} />
        Add Custom Meal
        <ChevronDown size={14} className={`transition-transform ${showCustom ? 'rotate-180' : ''}`} />
      </button>

      {showCustom && (
        <div className="card space-y-3 animate-slide-up">
          <p className="text-[10px] font-semibold text-muted uppercase tracking-widest">Custom Meal</p>
          <div className="grid grid-cols-4 gap-2">
            <div className="col-span-1">
              <input value={custom.emoji} onChange={e => setCustom(p => ({ ...p, emoji: e.target.value }))}
                className="text-center text-xl" style={{ padding: '0.5rem' }} placeholder="🍽️" />
            </div>
            <div className="col-span-3">
              <input value={custom.name} onChange={e => setCustom(p => ({ ...p, name: e.target.value }))}
                placeholder="Meal name" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input type="number" value={custom.calories} onChange={e => setCustom(p => ({ ...p, calories: e.target.value }))} placeholder="Calories" />
            <input type="number" value={custom.protein}  onChange={e => setCustom(p => ({ ...p, protein:  e.target.value }))} placeholder="Protein (g)" />
            <input type="number" value={custom.carbs}    onChange={e => setCustom(p => ({ ...p, carbs:    e.target.value }))} placeholder="Carbs (g)" />
            <input type="number" value={custom.fat}      onChange={e => setCustom(p => ({ ...p, fat:      e.target.value }))} placeholder="Fat (g)" />
          </div>
          <button onClick={addCustomMeal} className="w-full py-2.5 rounded-xl bg-accent text-black font-bold text-sm hover:bg-accent/90 transition-colors">
            Add Meal
          </button>
        </div>
      )}

      {/* ── Food database search ── */}
      <div className="space-y-3">
        <p className="text-[10px] font-semibold text-muted uppercase tracking-widest">Food Database</p>

        {/* Search */}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="pl-9" placeholder="Search foods…" />
        </div>

        {/* Category tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {mealCategories.map(c => (
            <button key={c.id} onClick={() => setCategory(c.id)}
              className={`flex-shrink-0 text-[11px] px-3 py-1.5 rounded-full border transition-all font-medium ${
                category === c.id
                  ? 'bg-accent-dim border-accent/30 text-accent'
                  : 'border-border-subtle text-muted hover:text-white'
              }`}>
              {c.label}
            </button>
          ))}
        </div>

        {/* Food list */}
        <div className="space-y-1.5">
          {filtered.map(meal => (
            <div key={meal.id} className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border-subtle hover:border-white/10 transition-colors">
              <span className="text-xl flex-shrink-0">{meal.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{meal.name}</p>
                <p className="text-[10px] text-muted">
                  {meal.calories} cal · <span className="text-accent">{meal.protein}g prot</span> · {meal.carbs}g carbs · {meal.fat}g fat
                </p>
              </div>
              <button onClick={() => addMeal(meal)}
                className="flex-shrink-0 w-8 h-8 rounded-xl bg-accent-dim border border-accent/20 flex items-center justify-center hover:bg-accent/20 transition-colors">
                <Plus size={14} className="text-accent" />
              </button>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-muted text-sm py-8">No foods found. Try a different search.</p>
          )}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-elevated border border-accent/20 text-accent text-sm font-medium px-4 py-2.5 rounded-full shadow-lg animate-fade-in z-50">
          {toast}
        </div>
      )}

      <div className="h-2" />
    </div>
  )
}
