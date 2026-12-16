// BottomNav — primary module navigation.
// Transparent mode renders Tao symbols as glyphs (copied from the sample):
// Learning ☰ · Meditate ◐ · Sleep ☾ · Tao Weight ♨ · Resonance ≋,
// with a 34px ink circle behind the active glyph.

import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Learning', glyph: '☰', glyphSize: 15, to: '/learning' },
  { label: 'Meditate', glyph: '◐', glyphSize: 26, glow: true, to: '/meditate' },
  { label: 'Sleep', glyph: '☾', glyphSize: 22, glow: true, to: '/sleep' },
  { label: 'Tao Weight', glyph: '♨', glyphSize: 22, glow: true, to: '/tao-weight' },
  { label: 'Resonance', glyph: '≋', glyphSize: 22, glow: true, to: '/harmony-resonance' },
]

function BottomNav({ transparent = false }) {
  return (
    <nav
      className={
        transparent
          ? 'sticky bottom-0 z-20'
          : 'sticky bottom-0 z-10 border-t border-black/5 bg-white/80 backdrop-blur-lg'
      }
      aria-label="Primary"
    >
      <ul className="flex">
        {navItems.map(({ label, glyph, glyphSize, glow, to }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end
              className={({ isActive }) => {
                if (transparent) {
                  return 'flex w-full flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] text-[#2b2b26] transition-colors'
                }
                return [
                  'flex w-full flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] transition-colors',
                  isActive
                    ? 'border-t-2 border-stone-900 text-stone-900'
                    : 'border-t-2 border-transparent text-stone-400',
                ].join(' ')
              }}
            >
              {({ isActive }) => (
                <>
                  {transparent ? (
                    <span
                      className={`flex size-[34px] items-center justify-center rounded-full leading-none ${
                        isActive
                          ? 'bg-[#2b2b26] text-[#f7f3eb]'
                          : glow
                            ? '[text-shadow:0_0_8px_rgba(255,255,255,0.85),0_0_18px_rgba(255,255,255,0.8)]'
                            : ''
                      }`}
                      style={{ fontSize: glyphSize, WebkitTextStroke: '0.6px currentColor' }}
                    >
                      {glyph}
                    </span>
                  ) : (
                    <span className="leading-none" style={{ fontSize: glyphSize, WebkitTextStroke: '0.6px currentColor' }}>
                      {glyph}
                    </span>
                  )}
                  <span
                    className={
                      transparent
                        ? '[text-shadow:0_0_8px_rgba(255,255,255,0.85),0_0_18px_rgba(255,255,255,0.8)]'
                        : ''
                    }
                  >
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default BottomNav
