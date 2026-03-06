'use client'
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { workoutPlan, supplementSchedule, supplementNotes } from '@/lib/workoutData'
import { mealDatabase, mealCategories } from '@/lib/mealData'

function WorkoutDayCard({ workout }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-border-subtle rounded-xl overflow-hidden">
      <button className="w-full p-4 flex items-center justify-between text-left hover:bg-elevated transition-colors"
              onClick={() => setOpen(!open)}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
               style={{ background: workout.accentColor + '18' }}>
            {workout.emoji}
          </div>
          <div>
            <p className="font-semibold text-sm" style={{ color: workout.accentColor }}>Day {workout.day} — {workout.name}</p>
            <p className="text-[11px] text-muted">{workout.focus} · {workout.duration}</p>
          </div>
        </div>
        {open ? <ChevronUp size={16} className="text-muted flex-shrink-0" /> : <ChevronDown size={16} className="text-muted flex-shrink-0" />}
      </button>

      {open && (
        <div className="border-t border-border-subtle bg-card p-4 space-y-3">
          {workout.warning && (
            <div className="p-3 rounded-xl bg-warm-dim border border-warm/20 text-[11px] text-warm/90">
              ⚠️ {workout.warning}
            </div>
          )}
          <div className="space-y-3">
            {workout.exercises.map((ex, i) => (
              <div key={ex.id} className="flex gap-3">
                <span className="text-muted text-[11px] w-4 flex-shrink-0 mt-0.5">{i + 1}</span>
                <div>
                  <p className="text-sm font-medium">{ex.name}</p>
                  <p className="text-[11px] text-muted">{ex.sets} sets · {ex.reps} reps · rest {ex.rest}</p>
                  {ex.notes && <p className="text-[10px] text-muted/70 mt-0.5 italic">{ex.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

const MEAL_TIPS = [
  { emoji: '🎯', title: 'Hit 160g protein daily', body: 'Split across 2 meals + shake. Greek yogurt, turkey, chicken tikka, and protein shakes are your best friends.' },
  { emoji: '⏰', title: '12pm–7pm eating window', body: 'Your natural 17:7 IF. First meal at noon, last by 7pm. Coffee in the morning is fine — no calories.' },
  { emoji: '🍽️', title: 'Simple plate formula', body: '½ plate protein, ¼ veggies, ¼ carbs. Skip the rice at dinner. Double the protein instead.' },
  { emoji: '🍫', title: 'Dessert without disaster', body: 'Greek yogurt + dark chocolate shavings, protein bar, dark chocolate 85%, or fruit cup. Satisfy cravings under 200 kcal.' },
  { emoji: '🚫', title: 'Watch hidden calories', body: 'Sauces, rice, bread add up fast. At Dave\'s, skip the fries — tenders alone are solid macros.' },
]

export default function PlanPage() {
  const [tab, setTab] = useState('workout')
  const [mealCat, setMealCat] = useState('all')

  const filteredMeals = mealCat === 'all' ? mealDatabase : mealDatabase.filter(m => m.category === mealCat)

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── Header ── */}
      <div>
        <p className="text-muted text-sm">Plan & Guide</p>
        <h1 className="font-display text-2xl font-bold mt-0.5">Your Blueprint</h1>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 p-1 bg-elevated rounded-xl">
        {[['workout', 'Workout Plan'], ['meals', 'Meal Ideas'], ['supps', 'Supplements']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${tab === id ? 'bg-card text-white shadow' : 'text-muted hover:text-white'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* ── Workout Plan ── */}
      {tab === 'workout' && (
        <div className="space-y-3 animate-fade-in">
          <div className="card bg-accent-dim border-accent/20">
            <p className="text-[11px] font-semibold text-accent mb-1">6-Day Plan / 3-Day Minimum</p>
            <p className="text-[11px] text-white/70 leading-relaxed">
              All exercises are adapted for your slip disc and knee history. Do 3 days if life gets busy — you haven't failed.
              Thursdays football counts as Day 6 (Sport). Padel replaces or adds to it.
            </p>
          </div>
          <div className="space-y-2">
            {workoutPlan.map(w => <WorkoutDayCard key={w.day} workout={w} />)}
          </div>
        </div>
      )}

      {/* ── Meal Ideas ── */}
      {tab === 'meals' && (
        <div className="space-y-4 animate-fade-in">
          {/* Tips */}
          <div className="space-y-2">
            {MEAL_TIPS.map(tip => (
              <div key={tip.title} className="card flex gap-3">
                <span className="text-xl flex-shrink-0">{tip.emoji}</span>
                <div>
                  <p className="text-sm font-semibold">{tip.title}</p>
                  <p className="text-[11px] text-muted mt-0.5 leading-relaxed">{tip.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Category filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {mealCategories.map(c => (
              <button key={c.id} onClick={() => setMealCat(c.id)}
                className={`flex-shrink-0 text-[11px] px-3 py-1.5 rounded-full border transition-all font-medium ${
                  mealCat === c.id ? 'bg-accent-dim border-accent/30 text-accent' : 'border-border-subtle text-muted hover:text-white'
                }`}>
                {c.label}
              </button>
            ))}
          </div>

          {/* Meal cards */}
          <div className="space-y-1.5">
            {filteredMeals.map(m => (
              <div key={m.id} className="card flex items-center gap-3 py-3">
                <span className="text-2xl flex-shrink-0">{m.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{m.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-warm">{m.calories} kcal</span>
                    <span className="text-[10px] text-accent font-semibold">{m.protein}g protein</span>
                    <span className="text-[10px] text-muted">{m.carbs}g C · {m.fat}g F</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Supplements ── */}
      {tab === 'supps' && (
        <div className="space-y-4 animate-fade-in">
          <div className="card bg-accent-dim border-accent/20">
            <p className="text-[11px] font-semibold text-accent mb-1">Your Stack</p>
            <p className="text-[11px] text-white/70 leading-relaxed">
              You already have protein, creatine, multivitamin, D3, magnesium, ashwagandha, and collagen. That's a solid foundation.
              Be consistent — occasional use gives no benefit.
            </p>
          </div>

          {Object.entries(supplementSchedule).map(([timing, items]) => (
            <div key={timing}>
              <p className="text-[10px] font-semibold text-muted uppercase tracking-widest mb-2">
                {timing === 'morning' ? '☀️ Morning (with coffee)' :
                 timing === 'workout' ? '🏋️ Around Workout' :
                 timing === 'night'   ? '🌙 Before Bed' : '⚡ Optional / NAD+'}
              </p>
              <div className="space-y-2">
                {items.map(name => (
                  <div key={name} className="card py-3 space-y-1">
                    <p className="text-sm font-semibold">{name}</p>
                    <p className="text-[11px] text-muted leading-relaxed">{supplementNotes[name]}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="card border-accent/15">
            <p className="text-sm font-semibold mb-2">💡 On NMN (NAD+ Precursor)</p>
            <p className="text-[11px] text-muted leading-relaxed">
              NMN 250–500mg/day is the most studied oral NAD+ precursor. Research suggests benefits for energy production, cellular repair,
              and healthy aging. Take in the morning on an empty stomach. Brands like Tru Niagen (NR) and DoNotAge NMN are available online and can be shipped to Dubai.
              This is optional but aligns with your goal to feel and look younger.
            </p>
          </div>
        </div>
      )}

      <div className="h-2" />
    </div>
  )
}
