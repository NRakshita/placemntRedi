import { useEffect, useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { PRACTICE_TRACKS } from '../data/practiceBank'
import { getLatestEntry } from '../lib/storage'
import { getPracticeState, setPracticeCompleted, setPracticeNote } from '../lib/userData'
import { ExternalLink, Target } from 'lucide-react'

function getOverallProgress(state) {
  const items = PRACTICE_TRACKS.flatMap((t) => t.items)
  const total = items.length
  const done = items.reduce((acc, item) => acc + (state.completed?.[item.id] ? 1 : 0), 0)
  return { done, total }
}

export default function Practice() {
  const [trackId, setTrackId] = useState(PRACTICE_TRACKS[0]?.id || 'dsa')
  const [filter, setFilter] = useState('all') // all | pending | done
  const [state, setState] = useState(() => getPracticeState())
  const latest = useMemo(() => getLatestEntry(), [])

  useEffect(() => {
    setState(getPracticeState())
  }, [])

  const track = useMemo(
    () => PRACTICE_TRACKS.find((t) => t.id === trackId) || PRACTICE_TRACKS[0],
    [trackId]
  )

  const items = useMemo(() => {
    const base = track?.items || []
    if (filter === 'done') return base.filter((i) => !!state.completed?.[i.id])
    if (filter === 'pending') return base.filter((i) => !state.completed?.[i.id])
    return base
  }, [track, filter, state.completed])

  const overall = useMemo(() => getOverallProgress(state), [state])
  const overallPct = overall.total === 0 ? 0 : Math.round((overall.done / overall.total) * 100)

  const recommendedSkills = useMemo(() => {
    if (!latest) return []
    const allSkills = []
    const flat = latest.extractedSkills || {}
    for (const arr of Object.values(flat)) {
      if (Array.isArray(arr)) allSkills.push(...arr)
    }
    const unique = [...new Set(allSkills.map((s) => String(s).trim()).filter(Boolean))]
    const map = latest.skillConfidenceMap || {}
    const needPractice = unique.filter((s) => (map[s] || 'practice') === 'practice')
    return needPractice.slice(0, 8)
  }, [latest])

  const onToggle = (itemId, checked) => {
    const next = setPracticeCompleted(itemId, checked)
    setState(next)
  }

  const onNote = (itemId, note) => {
    const next = setPracticeNote(itemId, note)
    setState(next)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Practice</h1>
          <p className="text-gray-600 mt-1">Track problems, mark progress, and keep quick notes.</p>
        </div>
        <Card className="w-full max-w-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Overall progress</CardTitle>
            <CardDescription>{overall.done}/{overall.total} completed</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <div className="text-xs text-gray-500 mt-2">{overallPct}%</div>
          </CardContent>
        </Card>
      </div>

      {recommendedSkills.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              Recommended (from your latest JD analysis)
            </CardTitle>
            <CardDescription>Focus on these skills first.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {recommendedSkills.map((s) => (
                <span
                  key={s}
                  className="text-xs font-medium px-2 py-1 rounded-full bg-primary-light text-primary"
                >
                  {s}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-2">
          {PRACTICE_TRACKS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTrackId(t.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                trackId === t.id
                  ? 'bg-primary-light text-primary border-primary/30'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-sm text-gray-500">Show</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="done">Completed</option>
          </select>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle>{track?.label}</CardTitle>
          <CardDescription>{track?.description}</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {items.length === 0 ? (
              <div className="text-sm text-gray-500 py-8 text-center">No items in this filter.</div>
            ) : (
              items.map((item) => {
                const checked = !!state.completed?.[item.id]
                const note = state.notes?.[item.id] || ''
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg border border-gray-200 bg-white"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => onToggle(item.id, e.target.checked)}
                          className="mt-1 h-4 w-4"
                        />
                        <div>
                          <div className={`font-medium ${checked ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                            {item.title}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            {item.source} • {item.difficulty}
                            {item.tags?.length ? ` • ${item.tags.join(', ')}` : ''}
                          </div>
                        </div>
                      </label>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                        >
                          Open <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    <div className="mt-3">
                      <textarea
                        value={note}
                        onChange={(e) => onNote(item.id, e.target.value)}
                        placeholder="Notes (what you learned, mistakes, approach, etc.)"
                        className="w-full min-h-[72px] text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
