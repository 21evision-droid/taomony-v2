// ExplorationCardShell — shared folded card shell for journey explorations.
//
// Default (folded) state shows: number circle, title, an optional engagement
// badge, the Day range, and a one-line italic purpose. The long invitation
// body stays hidden until the "About" toggle reveals it. The parent owns the
// "one card open at a time" rule via the `open` / `onToggle` props. The
// bottom-right slot (`footerRight`) is filled by the parent — "Open
// exploration →" for templated cards, or the legacy Insight / skip controls.

export const STATE_LABELS = {
  explored: 'Explored',
  partially_explored: 'Partially Explored',
  not_sure: 'Not Sure',
};

export function engagementBadge(engagement) {
  const state = engagement?.state;
  if (!state || !STATE_LABELS[state]) return null;
  const explored = state === 'explored';
  return (
    <span
      className={`inline-block font-semibold text-[11px] rounded-full px-[9px] py-0.5 ml-2 align-middle ${
        explored
          ? 'text-[#4a7a4f] bg-[#e6efe2]'
          : 'text-[#8a7a5c] bg-[#efe7d8]'
      }`}
    >
      {explored ? '✓ Explored' : STATE_LABELS[state]}
    </span>
  );
}

function ExplorationCardShell({
  order,
  title,
  days,
  purpose,
  badge = null,
  open = false,
  onToggle,
  children,
  footerRight = null,
  footerBelow = null,
}) {
  return (
    <div className="bg-[#fffdf8] border border-[#e3d9c6] rounded-2xl px-[18px] pt-4 pb-[14px]">
      <div>
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#efe7d8] text-[#8a7a5c] text-xs font-semibold align-middle mr-2">
          {order}
        </span>
        <span className="inline align-middle text-[17px] font-bold text-[#3d362b]">
          {title}
        </span>
        {badge}
      </div>

      {days && <div className="text-xs text-[#a2937a] mt-1 ml-8">{days}</div>}

      {purpose && (
        <p className="italic text-[13.5px] leading-[1.5] text-[#8a7a5c] mt-[10px] ml-8">
          {purpose}
        </p>
      )}

      {open && (
        <div className="text-[14.5px] leading-[1.6] text-[#5c5344] mt-3 mb-0.5 ml-8 pt-3 border-t border-dashed border-[#e3d9c6] whitespace-pre-line">
          {children}
        </div>
      )}

      <div className="flex items-center justify-between mt-3 ml-8">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="text-[12.5px] text-[#a2937a] py-1 cursor-pointer hover:text-[#8a7a5c] transition-colors"
        >
          About{' '}
          <span
            className={`inline-block transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
          >
            ▾
          </span>
        </button>
        {footerRight}
      </div>
      {footerBelow}
    </div>
  );
}

export default ExplorationCardShell;
