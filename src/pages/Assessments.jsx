import { useEffect, useMemo, useRef, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { ASSESSMENTS } from '../data/assessmentBank'
import { addAssessmentAttempt, getAssessmentAttempts } from '../lib/userData'
import { Clock, RotateCcw } from 'lucide-react'

function formatDuration(sec) {
  if (!Number.isFinite(sec) || sec <= 0) return '--:--'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function Assessments() {
  const [attempts, setAttempts] = useState(() => getAssessmentAttempts())
  const [activeId, setActiveId] = useState(null)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState([])
  const [secondsLeft, setSecondsLeft] = useState(null)
  const [result, setResult] = useState(null)
  const startedAtRef = useRef(null)

  const active = useMemo(
    () => ASSESSMENTS.find((a) => a.id === activeId) || null,
    [activeId]
  )

  const total = active?.questions?.length || 0
  const current = active?.questions?.[currentIdx] || null

  useEffect(() => {
    if (!active || secondsLeft === null || result) return
    if (secondsLeft <= 0) {
      handleSubmit()
      return
    }
    const t = setInterval(() => setSecondsLeft((s) => (s === null ? null : s - 1)), 1000)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, secondsLeft, result])

  const startAssessment = (id) => {
    const a = ASSESSMENTS.find((x) => x.id === id)
    if (!a) return
    setActiveId(id)
    setCurrentIdx(0)
    setAnswers(new Array(a.questions.length).fill(null))
    setResult(null)
    startedAtRef.current = Date.now()
    setSecondsLeft(Math.max(1, (a.minutes || 10) * 60))
  }

  const handleSelect = (optionIdx) => {
    setAnswers((prev) => {
      const next = prev.slice()
      next[currentIdx] = optionIdx
      return next
    })
  }

  const handleSubmit = () => {
    if (!active) return
    const durationSec = startedAtRef.current ? Math.round((Date.now() - startedAtRef.current) / 1000) : null
    const score = active.questions.reduce((acc, q, i) => acc + (answers[i] === q.answerIndex ? 1 : 0), 0)
    const r = { score, total: active.questions.length, durationSec }
    setResult(r)
    addAssessmentAttempt({
      type: active.id,
      title: active.title,
      score,
      total: active.questions.length,
      durationSec,
    })
    setAttempts(getAssessmentAttempts())
    setSecondsLeft(null)
  }

  const reset = () => {
    setActiveId(null)
    setCurrentIdx(0)
    setAnswers([])
    setSecondsLeft(null)
    setResult(null)
    startedAtRef.current = null
  }

  if (active) {
    const answeredCount = answers.filter((a) => a !== null && a !== undefined).length
    const pct = total === 0 ? 0 : Math.round(((currentIdx + 1) / total) * 100)

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{active.title}</h1>
            <p className="text-gray-600 mt-1">Answer all questions and submit. Attempts are saved in History.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border bg-white text-sm text-gray-700">
              <Clock className="w-4 h-4 text-gray-500" />
              {secondsLeft !== null ? formatDuration(secondsLeft) : '--:--'}
            </div>
            <button
              onClick={reset}
              className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
              title="Exit"
            >
              Exit
            </button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-4">
              <CardTitle className="text-base">Question {currentIdx + 1} of {total}</CardTitle>
              <CardDescription>{answeredCount}/{total} answered</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>

            {result ? (
              <div className="p-4 rounded-lg border border-gray-200 bg-gray-50">
                <div className="text-lg font-semibold text-gray-900">
                  Score: {result.score}/{result.total}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Time: {result.durationSec ? formatDuration(result.durationSec) : '--:--'}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => startAssessment(active.id)}
                    className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Retake
                  </button>
                  <button
                    onClick={reset}
                    className="px-4 py-2 border border-gray-200 bg-white hover:bg-gray-50 text-sm font-medium rounded-lg transition-colors"
                  >
                    Back
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="font-medium text-gray-900">{current?.question}</div>
                <div className="mt-3 space-y-2">
                  {current?.options?.map((opt, idx) => {
                    const selected = answers[currentIdx] === idx
                    return (
                      <button
                        key={opt}
                        onClick={() => handleSelect(idx)}
                        className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                          selected
                            ? 'border-primary/40 bg-primary-light text-primary'
                            : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-800'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    disabled={currentIdx === 0}
                    className="px-4 py-2 border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:hover:bg-white text-sm font-medium rounded-lg transition-colors"
                  >
                    Previous
                  </button>
                  <div className="flex items-center gap-2">
                    {currentIdx < total - 1 ? (
                      <button
                        onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))}
                        className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        Next
                      </button>
                    ) : (
                      <button
                        onClick={handleSubmit}
                        className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        Submit
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Assessments</h1>
        <p className="text-gray-600 mt-1">Take quick timed mocks. Attempts are stored locally.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {ASSESSMENTS.map((a) => (
          <Card key={a.id} className="hover:border-primary/40 transition-colors">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{a.title}</CardTitle>
              <CardDescription>{a.questions.length} questions • {a.minutes} min</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <button
                onClick={() => startAssessment(a.id)}
                className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors"
              >
                Start
              </button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Recent attempts</CardTitle>
          <CardDescription>Your latest mock test results</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          {attempts.length === 0 ? (
            <div className="text-sm text-gray-500 py-8 text-center">No attempts yet.</div>
          ) : (
            <div className="overflow-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="py-2 pr-4 font-medium">Assessment</th>
                    <th className="py-2 pr-4 font-medium">Score</th>
                    <th className="py-2 pr-4 font-medium">Time</th>
                    <th className="py-2 pr-4 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {attempts.slice(0, 10).map((a) => (
                    <tr key={a.id} className="border-b last:border-0">
                      <td className="py-3 pr-4 text-gray-900">{a.title}</td>
                      <td className="py-3 pr-4 text-gray-900">
                        {a.score}/{a.total}
                      </td>
                      <td className="py-3 pr-4 text-gray-700">{formatDuration(a.durationSec)}</td>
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
    </div>
  )
}
