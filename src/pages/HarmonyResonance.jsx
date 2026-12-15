import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, MessageCircle, PenLine, X } from 'lucide-react'
import {
  addComment,
  fetchComments,
  fetchReactionCounts,
  fetchReflections,
  subscribe,
  toggleLike,
} from '../data/reflectionStore'
import { useAuth } from '../contexts/AuthContext'

const MODULES = [
  { key: 'learning', label: 'Learning', icon: '📖' },
  { key: 'meditate', label: 'Meditate', icon: '🧘' },
  { key: 'sleep', label: 'Sleep', icon: '🌙' },
  { key: 'eating', label: 'Eating', icon: '🍚' },
]

function moduleLabel(source) {
  return MODULES.find((m) => m.key === source)?.label || source
}

function formatTime(dateStr) {
  return new Date(dateStr).toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function startOfDay(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

function dayLabel(dateStr) {
  const day = startOfDay(new Date(dateStr))
  const today = startOfDay(new Date())
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)

  if (day.getTime() === today.getTime()) return 'Today'
  if (day.getTime() === yesterday.getTime()) return 'Yesterday'
  return new Date(dateStr).toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

// Group a newest-first list into consecutive calendar-day buckets.
function groupByDay(reflections) {
  const groups = []
  let currentLabel = null
  for (const r of reflections) {
    const label = dayLabel(r.created_at)
    if (label !== currentLabel) {
      groups.push({ label, items: [] })
      currentLabel = label
    }
    groups[groups.length - 1].items.push(r)
  }
  return groups
}

function ReflectionCard({ reflection, reaction, onReactionChange }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()

  const [comments, setComments] = useState(null) // null = not loaded yet
  const [expanded, setExpanded] = useState(false)
  const [composerOpen, setComposerOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)

  const likeCount = reaction?.likeCount || 0
  const liked = reaction?.liked || false
  const commentCount = reaction?.commentCount || 0

  const author = reflection.profiles?.display_name || 'Anonymous'

  function goLogin() {
    navigate(`/login?redirect=${encodeURIComponent(location.pathname)}`)
  }

  async function handleLike() {
    if (!user) {
      goLogin()
      return
    }
    const result = await toggleLike(reflection.id)
    if (result) {
      onReactionChange(reflection.id, {
        liked: result.liked,
        likeCount: Math.max(0, likeCount + (result.liked ? 1 : -1)),
      })
    }
  }

  async function handleToggleComments() {
    if (!user) {
      goLogin()
      return
    }
    const opening = !expanded
    setExpanded(opening)
    if (!opening) setComposerOpen(false)
    if (opening && comments === null) {
      const rows = await fetchComments(reflection.id)
      setComments(rows)
    }
  }

  async function handleSubmitComment(e) {
    e.preventDefault()
    if (!user) {
      goLogin()
      return
    }
    const content = draft.trim()
    if (!content || sending) return
    setSending(true)
    const row = await addComment(reflection.id, content)
    setSending(false)
    if (row) {
      setComments((prev) => [...(prev || []), row])
      setDraft('')
      setComposerOpen(false)
      onReactionChange(reflection.id, { commentCount: commentCount + 1 })
    }
  }

  function handleCancelComment() {
    setComposerOpen(false)
    setDraft('')
  }

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4">
      <div className="mb-0.5 flex flex-wrap items-baseline gap-x-2">
        <span className="text-sm font-semibold text-stone-900">{author}</span>
        <span className="text-xs text-stone-400">
          {formatTime(reflection.created_at)}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-stone-700">{reflection.content}</p>

      <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-stone-400">
        <span>{moduleLabel(reflection.source)}</span>
        {reflection.source_detail && (
          <>
            <span aria-hidden="true">·</span>
            <span>{reflection.source_detail}</span>
          </>
        )}
      </div>

      {/* Actions — bottom-left */}
      <div className="mt-2 flex items-center gap-4 border-t border-stone-100 pt-2">
        <button
          onClick={handleLike}
          className="flex cursor-pointer items-center gap-1.5 border-none bg-transparent text-xs font-medium text-stone-500 transition-colors hover:text-stone-800"
          aria-label="Like"
        >
          <Heart
            size={15}
            className={liked ? 'fill-red-500 text-red-500' : 'text-stone-400'}
          />
          <span>{likeCount}</span>
        </button>

        <button
          onClick={handleToggleComments}
          className="flex cursor-pointer items-center gap-1.5 border-none bg-transparent text-xs font-medium text-stone-500 transition-colors hover:text-stone-800"
          aria-label="Comment"
        >
          <MessageCircle size={15} className="text-stone-400" />
          <span>{commentCount}</span>
        </button>
      </div>

      {/* Inline comment thread */}
      {expanded && (
        <div className="mt-2 rounded-lg bg-stone-50 p-3">
          {comments === null ? (
            <p className="text-xs text-stone-400">Loading comments...</p>
          ) : comments.length === 0 ? (
            <p className="text-xs text-stone-400">No comments yet.</p>
          ) : (
            <div className="space-y-2">
              {comments.map((c) => (
                <div key={c.id}>
                  <div className="mb-0.5 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-xs font-semibold text-stone-700">
                      {c.profiles?.display_name || 'Anonymous'}
                    </span>
                    <span className="text-[11px] text-stone-400">
                      {formatTime(c.created_at)}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-stone-600">{c.content}</p>
                </div>
              ))}
            </div>
          )}

          {composerOpen ? (
            <form onSubmit={handleSubmitComment} className="mt-3 flex items-center gap-2">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Add a comment..."
                className="min-w-0 flex-1 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs outline-none transition-colors focus:border-stone-400 font-sans"
              />
              <button
                type="submit"
                disabled={sending}
                className="cursor-pointer rounded-lg bg-stone-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-700 disabled:opacity-50 border-none font-sans"
              >
                {sending ? '...' : 'Send'}
              </button>
              <button
                type="button"
                onClick={handleCancelComment}
                className="cursor-pointer rounded-full border-none bg-transparent p-1.5 text-stone-400 transition-colors hover:bg-stone-200 hover:text-stone-600"
                aria-label="Cancel comment"
              >
                <X size={16} />
              </button>
            </form>
          ) : (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setComposerOpen(true)}
                className="cursor-pointer rounded-full border-none bg-transparent p-1.5 text-stone-400 transition-colors hover:bg-stone-200 hover:text-stone-600"
                aria-label="Add comment"
              >
                <PenLine size={16} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function HarmonyResonance() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  // { type: 'all' } | { type: 'source', source } | { type: 'sub', source, detail }
  const [selected, setSelected] = useState({ type: 'all' })
  const [reflections, setReflections] = useState([])
  const [reactions, setReactions] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    const load = async () => {
      const rows = await fetchReflections()
      if (!active) return
      setReflections(rows)
      setLoading(false)
      const map = await fetchReactionCounts(rows.map((r) => r.id))
      if (active) setReactions(map)
    }
    load()
    const unsubscribe = subscribe(load)
    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  const updateReaction = (id, patch) => {
    setReactions((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] || { likeCount: 0, liked: false, commentCount: 0 }),
        ...patch,
      },
    }))
  }

  // Distinct sub-sources per module, derived from the loaded reflections.
  const subSources = useMemo(() => {
    const map = {}
    for (const r of reflections) {
      if (r.source_detail) {
        if (!map[r.source]) map[r.source] = new Set()
        map[r.source].add(r.source_detail)
      }
    }
    return map
  }, [reflections])

  const visible = useMemo(() => {
    if (selected.type === 'all') return reflections
    if (selected.type === 'source') {
      return reflections.filter((r) => r.source === selected.source)
    }
    return reflections.filter(
      (r) => r.source === selected.source && r.source_detail === selected.detail,
    )
  }, [reflections, selected])

  const groups = useMemo(() => groupByDay(visible), [visible])

  const feedTitle =
    selected.type === 'all'
      ? 'All Resonance'
      : selected.type === 'source'
        ? moduleLabel(selected.source)
        : selected.detail

  const select = (next) => {
    setSelected(next)
    setSidebarOpen(false)
  }

  return (
    <div className="relative flex h-full flex-col">
      {/* ── Hero ── */}
      <div className="relative bg-gradient-to-b from-[#faf6ef] to-[#f0e8d8] px-5 pb-4 pt-6 text-center">
        <button
          onClick={() => setSidebarOpen(true)}
          className="absolute left-3 top-[50px] rounded-lg p-1.5 text-stone-500 transition-colors hover:bg-stone-200/60"
          aria-label="Open sources"
        >
          <Menu size={22} strokeWidth={1.8} />
        </button>
        <h2 className="mb-1 flex items-center justify-center gap-1.5 font-cn text-[15px] font-semibold tracking-[3px] text-[#2c2416]">
          <span className="inline-block text-[#b8860b]">✦</span> Harmony Resonance
        </h2>
        <h3 className="mb-2 font-sans text-[22px] font-bold tracking-tight text-[#b8860b]">
          Collective Wisdom
        </h3>
        <p className="mx-auto max-w-[320px] text-[13px] leading-relaxed text-[#5a4a3a] opacity-70">
          Reflections from every practice, gathered in one place.
        </p>
      </div>

      {/* ── Backdrop ── */}
      {sidebarOpen && (
        <div
          className="absolute inset-0 z-30 bg-black/40 transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar Drawer ── */}
      <aside
        className={`absolute inset-0 z-40 overflow-y-auto bg-white shadow-xl shadow-black/10 transition-transform duration-300 scrollbar-hide ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3">
          <span className="font-serif-premium text-base tracking-wide text-stone-800">
            Sources
          </span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
            aria-label="Close sources"
          >
            <X size={20} strokeWidth={1.8} />
          </button>
        </div>

        <button
          onClick={() => select({ type: 'all' })}
          className={`flex w-full items-center px-4 py-2.5 text-left text-sm transition-colors ${
            selected.type === 'all'
              ? 'bg-stone-100 font-medium text-stone-900'
              : 'text-stone-500 hover:bg-stone-50 hover:text-stone-700'
          }`}
        >
          <span className="mr-3 text-base">🌐</span>
          All Resonance
        </button>

        {MODULES.map((mod) => {
          const details = subSources[mod.key] ? [...subSources[mod.key]] : []
          return (
            <div key={mod.key}>
              <button
                onClick={() => select({ type: 'source', source: mod.key })}
                className={`flex w-full items-center px-4 py-2 text-left text-sm transition-colors ${
                  selected.type === 'source' && selected.source === mod.key
                    ? 'bg-stone-100 font-medium text-stone-900'
                    : 'text-stone-500 hover:bg-stone-50 hover:text-stone-700'
                }`}
              >
                <span className="mr-3">{mod.icon}</span>
                {mod.label}
              </button>

              {details.map((detail) => (
                <button
                  key={detail}
                  onClick={() => select({ type: 'sub', source: mod.key, detail })}
                  className={`flex w-full items-center py-1.5 pl-11 pr-4 text-left text-sm transition-colors ${
                    selected.type === 'sub' &&
                    selected.source === mod.key &&
                    selected.detail === detail
                      ? 'bg-stone-100 font-medium text-stone-900'
                      : 'text-stone-500 hover:bg-stone-50 hover:text-stone-700'
                  }`}
                >
                  <span className="mr-3 text-stone-300">#</span>
                  {detail}
                </button>
              ))}
            </div>
          )
        })}
      </aside>

      {/* ── Main Feed ── */}
      <div className="flex-1 overflow-y-auto px-4 pb-6 pt-5 scrollbar-hide">
        <p className="mb-4 text-sm text-stone-600">{feedTitle}</p>

        <div>
          {loading ? (
            <p className="py-8 text-center text-sm text-stone-600">
              Loading reflections...
            </p>
          ) : groups.length === 0 ? (
            <p className="py-8 text-center text-sm text-stone-600">
              No reflections here yet.
            </p>
          ) : (
            groups.map((group) => (
              <div key={group.label}>
                {/* Date divider */}
                <div className="my-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-stone-200" />
                  <span className="text-xs font-medium text-stone-600">
                    {group.label}
                  </span>
                  <div className="h-px flex-1 bg-stone-200" />
                </div>

                <div className="space-y-3">
                  {group.items.map((r) => (
                    <ReflectionCard
                      key={r.id}
                      reflection={r}
                      reaction={reactions[r.id]}
                      onReactionChange={updateReaction}
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default HarmonyResonance
