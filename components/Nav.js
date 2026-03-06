'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, UtensilsCrossed, Dumbbell, Activity, TrendingUp, BookOpen } from 'lucide-react'

const navLinks = [
  { href: '/',         label: 'Home',     icon: LayoutDashboard },
  { href: '/meals',    label: 'Meals',    icon: UtensilsCrossed },
  { href: '/workout',  label: 'Workout',  icon: Dumbbell },
  { href: '/habits',   label: 'Habits',   icon: Activity },
  { href: '/progress', label: 'Progress', icon: TrendingUp },
]

export default function Nav() {
  const path = usePathname()

  return (
    <>
      {/* ── Mobile bottom bar ── */}
      <nav className="fixed bottom-0 inset-x-0 z-50 md:hidden"
           style={{ background: 'rgba(7,7,12,0.95)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center justify-around h-16 px-2 safe-area-inset-bottom">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const active = path === href
            return (
              <Link key={href} href={href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${active ? 'text-accent' : 'text-muted'}`}>
                <Icon size={20} strokeWidth={active ? 2.5 : 1.5} />
                <span className="text-[9px] font-medium tracking-wide uppercase">{label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* ── Desktop sidebar ── */}
      <nav className="hidden md:flex fixed top-0 left-0 h-full w-60 flex-col z-50"
           style={{ background: '#0A0A12', borderRight: '1px solid rgba(255,255,255,0.06)' }}>

        {/* Brand */}
        <div className="px-6 pt-8 pb-6">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold text-accent tracking-tight">Vredz</span>
          </div>
          <p className="text-muted text-xs mt-0.5 tracking-wide">Health Hub</p>
        </div>

        {/* Links */}
        <div className="flex-1 px-3 space-y-0.5">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const active = path === href
            return (
              <Link key={href} href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm ${
                  active
                    ? 'bg-accent-dim text-accent font-semibold'
                    : 'text-muted hover:text-white hover:bg-elevated'
                }`}>
                <Icon size={17} strokeWidth={active ? 2.5 : 1.5} />
                {label}
              </Link>
            )
          })}
        </div>

        {/* Plan link at bottom */}
        <div className="px-3 pb-8">
          <Link href="/plan"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm ${
              path === '/plan' ? 'bg-accent-dim text-accent font-semibold' : 'text-muted hover:text-white hover:bg-elevated'
            }`}>
            <BookOpen size={17} strokeWidth={1.5} />
            Plan & Guide
          </Link>
        </div>
      </nav>
    </>
  )
}
