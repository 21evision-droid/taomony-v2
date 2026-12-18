import { Outlet, Link, useLocation } from 'react-router-dom'
import { User as UserIcon, LogIn } from 'lucide-react'
import BottomNav from './components/BottomNav'
import DevPanel from './components/DevPanel'
import { useAuth } from './contexts/AuthContext'
import laoziWalking from './assets/learning-ink/laozi-walking.mp4'

// Module home routes whose background switches to the animated Lao Zi
// video. `/` redirects to `/learning`, so both count as Learning's home.
const MODULE_HOME_PATHS = new Set([
  '/',
  '/learning',
  '/meditate',
  '/sleep',
  '/tao-weight',
  '/harmony-resonance',
])

function Layout() {
  const { user, profile } = useAuth()
  const { pathname } = useLocation()
  const isModuleHome = MODULE_HOME_PATHS.has(pathname)

  return (
    <div className="app-container">
      {/* Global mountain background — InkJourney's fixed .ink-stage (z-70)
          and Login (outside Layout) cover it automatically. */}
      <div className="app-bg" aria-hidden="true" />
      {isModuleHome && (
        <video
          className="app-bg-video"
          src={laoziWalking}
          poster="/app-mountain-bg.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}
      <div className="app-veil" aria-hidden="true" />

      {/* Floating profile — top-right, no header bar */}
      <div className="absolute top-[52px] right-4 z-40">
        {user ? (
          <Link
            to="/profile"
            className="flex items-center justify-center size-[32px] rounded-full bg-black/30 backdrop-blur-sm text-white/60 hover:text-white/90 hover:bg-black/50 transition-all border border-white/10"
            title={profile?.display_name || user.email}
          >
            <span className="text-xs font-bold">
              {(profile?.display_name || user.email || '?').charAt(0).toUpperCase()}
            </span>
          </Link>
        ) : (
          <Link
            to="/login"
            className="flex items-center justify-center size-[32px] rounded-full bg-black/30 backdrop-blur-sm text-white/60 hover:text-white/90 hover:bg-black/50 transition-all border border-white/10"
            title="Sign In"
          >
            <LogIn size={14} />
          </Link>
        )}
      </div>

      <main className="flex-1 overflow-y-auto scrollbar-hide">
        <Outlet />
      </main>
      <BottomNav transparent />
      {import.meta.env.DEV && <DevPanel />}
    </div>
  )
}

export default Layout
