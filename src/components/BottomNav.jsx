// BottomNav — primary module navigation.
// Transparent mode renders Tao symbols as glyphs (copied from the sample):
// Learning ☰ · Meditate ◐ · Sleep ☾ · Tao Weight ♨ · Resonance ≋,
// with a 34px cream circle behind the active glyph.

import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Learning', glyph: '☰', glyphSize: 15, to: '/learning' },
  { label: 'Meditate', glyph: '◐', glyphSize: 22, glow: true, to: '/meditate' },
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
                  return 'flex w-full flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] text-[#f7f3eb] [text-shadow:0_1px_6px_rgba(0,0,0,0.55)] transition-colors'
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
                          ? 'bg-[rgba(247,243,235,0.92)] text-[#2b2b26]'
                          : glow
                            ? '[text-shadow:0_0_8px_rgba(247,243,235,0.85)]'
                            : ''
                      }`}
                      style={{ fontSize: glyphSize }}
                    >
                      {glyph}
                    </span>
                  ) : (
                    <span className="leading-none" style={{ fontSize: glyphSize }}>
                      {glyph}
                    </span>
                  )}
                  <span className={transparent && isActive ? 'text-white' : ''}>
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
