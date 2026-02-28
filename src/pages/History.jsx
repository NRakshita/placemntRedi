import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { getDisplayScore, getValidHistoryWithCorrupted } from '../lib/storage'
import { History as HistoryIcon } from 'lucide-react'
import { getAssessmentAttempts, getPracticeState } from '../lib/userData'
import { PRACTICE_TRACKS } from '../data/practiceBank'

export default function History() {
  const navigate = useNavigate()
  const { history, corruptedCount } = getValidHistoryWithCorrupted()
  const [tab, setTab] = useState('jd') // jd | assessments | practice

  const attempts = useMemo(() => getAssessmentAttempts(), [])
  const practice = useMemo(() => getPracticeState(), [])
  const practiceCounts = useMemo(() => {
    const items = PRACTICE_TRACKS.flatMap((t) => t.items)
    const total = items.length
    const completed = items.reduce((acc, it) => acc + (practice.completed?.[it.id] ? 1 : 0), 0)
    return { completed, total }
  }, [practice.completed])

  const formatDate = (iso) => {
    const d = new Date(iso)
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const handleClick = (id) => {
    navigate(`/dashboard/results?id=${id}`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">History</h1>
        <p className="text-gray-600 mt-1">JD analyses, assessments, and practice progress.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('jd')}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
            tab === 'jd'
              ? 'bg-primary-light text-primary border-primary/30'
              : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
          }`}
        >
          JD Analyses
        </button>
        <button
          onClick={() => setTab('assessments')}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
            tab === 'assessments'
              ? 'bg-primary-light text-primary border-primary/30'
              : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
          }`}
        >
          Assessments
        </button>
        <button
          onClick={() => setTab('practice')}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
            tab === 'practice'
              ? 'bg-primary-light text-primary border-primary/30'
              : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
          }`}
        >
          Practice
        </button>
      </div>

      {tab === 'jd' && (
        <>
          {corruptedCount > 0 && (
            <div className="p-3 text-sm text-amber-800 bg-amber-50 rounded-lg border border-amber-200">
              {corruptedCount === 1 ? "One" : corruptedCount} saved {corruptedCount === 1 ? "entry" : "entries"} couldn&apos;t be loaded. Create a new analysis.
            </div>
          )}

          {history.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <HistoryIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No analyses yet.</p>
                <p className="text-sm text-gray-500 mt-1">Analyze a job description to see your history here.</p>
                <button
                  onClick={() => navigate('/dashboard/analyze')}
                  className="mt-4 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Analyze JD
                </button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {history.map((entry) => (
                <Card
                  key={entry.id}
                  className="cursor-pointer hover:border-primary/50 hover:shadow-md transition-all"
                  onClick={() => handleClick(entry.id)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-base">
                        {entry.company || 'Unknown Company'}
                      </CardTitle>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary-light text-primary">
                        {getDisplayScore(entry)}/100
                      </span>
                    </div>
                    <CardDescription>
                      {entry.role || 'No role specified'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-xs text-gray-500">{formatDate(entry.createdAt)}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </>
      )}

      {tab === 'assessments' && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Assessment attempts</CardTitle>
            <CardDescription>Saved mock test results</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            {attempts.length === 0 ? (
              <div className="text-sm text-gray-500 py-8 text-center">
                No attempts yet. Start an assessment from the Assessments page.
              </div>
            ) : (
              <div className="overflow-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 border-b">
                      <th className="py-2 pr-4 font-medium">Assessment</th>
                      <th className="py-2 pr-4 font-medium">Score</th>
                      <th className="py-2 pr-4 font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attempts.slice(0, 25).map((a) => (
                      <tr key={a.id} className="border-b last:border-0">
                        <td className="py-3 pr-4 text-gray-900">{a.title}</td>
                        <td className="py-3 pr-4 text-gray-900">
                          {a.score}/{a.total}
                        </td>
                        <td className="py-3 pr-4 text-gray-700">
                          {new Date(a.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {tab === 'practice' && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Practice progress</CardTitle>
            <CardDescription>Completed practice items and notes</CardDescription>
          </CardHeader>
          <CardContent className="pt-0 space-y-4">
            <div className="p-3 rounded-lg border border-gray-200 bg-gray-50">
              <div className="text-sm text-gray-600">Overall completed</div>
              <div className="text-lg font-semibold text-gray-900">
                {practiceCounts.completed}/{practiceCounts.total}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PRACTICE_TRACKS.map((t) => {
                const total = t.items.length
                const done = t.items.reduce((acc, it) => acc + (practice.completed?.[it.id] ? 1 : 0), 0)
                const pct = total === 0 ? 0 : Math.round((done / total) * 100)
                return (
                  <div key={t.id} className="p-4 rounded-lg border border-gray-200 bg-white">
                    <div className="font-medium text-gray-900">{t.label}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{done}/{total} • {pct}%</div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden mt-3">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
