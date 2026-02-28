import { useEffect, useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { PRACTICE_TRACKS } from '../data/practiceBank'
import { getAssessmentAttempts, getPracticeState, getProfile, saveProfile } from '../lib/userData'

function computePracticeCounts(practiceState) {
  const items = PRACTICE_TRACKS.flatMap((t) => t.items)
  const total = items.length
  const completed = items.reduce((acc, it) => acc + (practiceState.completed?.[it.id] ? 1 : 0), 0)
  return { completed, total }
}

export default function Profile() {
  const [profile, setProfile] = useState(() => getProfile())
  const [savedMsg, setSavedMsg] = useState('')

  const practice = useMemo(() => getPracticeState(), [])
  const attempts = useMemo(() => getAssessmentAttempts(), [])

  useEffect(() => {
    setProfile(getProfile())
  }, [])

  const practiceCounts = useMemo(() => computePracticeCounts(practice), [practice])
  const practicePct =
    practiceCounts.total === 0 ? 0 : Math.round((practiceCounts.completed / practiceCounts.total) * 100)

  const avgScore = useMemo(() => {
    if (attempts.length === 0) return null
    const valid = attempts.filter((a) => Number.isFinite(a.score) && Number.isFinite(a.total) && a.total > 0)
    if (valid.length === 0) return null
    const pct = valid.reduce((acc, a) => acc + (a.score / a.total) * 100, 0) / valid.length
    return Math.round(pct)
  }, [attempts])

  const lastAttempt = attempts[0] || null

  const onSave = () => {
    const next = saveProfile(profile)
    setProfile(next)
    setSavedMsg('Saved')
    window.setTimeout(() => setSavedMsg(''), 1200)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Profile</h1>
        <p className="text-gray-600 mt-1">Your details are stored locally in this browser.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle>Basic info</CardTitle>
            <CardDescription>Update your preferences for your dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-gray-700">Name</label>
                <input
                  value={profile.name}
                  onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Email (optional)</label>
                <input
                  value={profile.email}
                  onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="name@example.com"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Target role</label>
                <input
                  value={profile.targetRole}
                  onChange={(e) => setProfile((p) => ({ ...p, targetRole: e.target.value }))}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="e.g., Software Engineer (Frontend)"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Daily goal (minutes)</label>
                <input
                  type="number"
                  min="0"
                  value={profile.dailyGoalMinutes}
                  onChange={(e) => setProfile((p) => ({ ...p, dailyGoalMinutes: e.target.value }))}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="flex items-end gap-2">
                <button
                  onClick={onSave}
                  className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Save
                </button>
                {savedMsg && <span className="text-sm text-green-700">{savedMsg}</span>}
              </div>
            </div>

            {profile.updatedAt && (
              <div className="text-xs text-gray-500">
                Last updated: {new Date(profile.updatedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Stats</CardTitle>
            <CardDescription>Quick snapshot of your progress</CardDescription>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            <div className="p-3 rounded-lg border border-gray-200 bg-gray-50">
              <div className="text-sm text-gray-600">Practice completed</div>
              <div className="text-lg font-semibold text-gray-900">
                {practiceCounts.completed}/{practiceCounts.total} ({practicePct}%)
              </div>
            </div>
            <div className="p-3 rounded-lg border border-gray-200 bg-gray-50">
              <div className="text-sm text-gray-600">Assessment attempts</div>
              <div className="text-lg font-semibold text-gray-900">{attempts.length}</div>
            </div>
            <div className="p-3 rounded-lg border border-gray-200 bg-gray-50">
              <div className="text-sm text-gray-600">Average score</div>
              <div className="text-lg font-semibold text-gray-900">{avgScore === null ? '—' : `${avgScore}%`}</div>
            </div>
            {lastAttempt && (
              <div className="text-xs text-gray-500">
                Latest: {lastAttempt.title} • {lastAttempt.score}/{lastAttempt.total} •{' '}
                {new Date(lastAttempt.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
