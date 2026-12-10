// ExplorationEntryCard — entry point for the new interactive exploration
// template (screens 1–4). Renders the folded card shell with an
// "Open exploration →" action in the bottom-right, matching the folded-card
// sample. ExplorationCard.jsx is intentionally NOT reused here, so its
// Insight and skip controls stay untouched.

import ExplorationCardShell, { engagementBadge } from './ExplorationCardShell';

function ExplorationEntryCard({
  practice,
  engagement = null,
  onOpen,
  open,
  onToggle,
}) {
  const { order, title, invitation, purpose, durationHint } = practice;

  return (
    <ExplorationCardShell
      order={order}
      title={title}
      days={durationHint}
      purpose={purpose}
      badge={engagementBadge(engagement)}
      open={open}
      onToggle={onToggle}
      footerRight={
        onOpen ? (
          <button
            onClick={onOpen}
            className="shrink-0 text-[13px] font-semibold text-[#fffdf8] bg-[#3d362b] rounded-full px-4 py-2 cursor-pointer hover:opacity-90 transition-opacity"
          >
            Open exploration →
          </button>
        ) : null
      }
    >
      {invitation}
    </ExplorationCardShell>
  );
}

export default ExplorationEntryCard;
