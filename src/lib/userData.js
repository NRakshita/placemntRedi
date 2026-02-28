const PROFILE_KEY = 'prp_profile'
const PRACTICE_KEY = 'prp_practice'
const ASSESSMENT_KEY = 'prp_assessment_attempts'

function safeParse(raw, fallback) {
  try {
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function getProfile() {
  const parsed = safeParse(localStorage.getItem(PROFILE_KEY), {})
  return {
    name: typeof parsed.name === 'string' ? parsed.name : '',
    email: typeof parsed.email === 'string' ? parsed.email : '',
    targetRole: typeof parsed.targetRole === 'string' ? parsed.targetRole : '',
    dailyGoalMinutes: Number.isFinite(parsed.dailyGoalMinutes)
      ? parsed.dailyGoalMinutes
      : 60,
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
  }
}

export function saveProfile(updates) {
  const current = getProfile()
  const next = {
    ...current,
    ...updates,
    dailyGoalMinutes: Number.isFinite(Number(updates?.dailyGoalMinutes))
      ? Number(updates.dailyGoalMinutes)
      : current.dailyGoalMinutes,
    updatedAt: new Date().toISOString(),
  }
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(next))
  } catch (e) {
    console.warn('Could not save profile:', e)
  }
  return getProfile()
}

export function getPracticeState() {
  const parsed = safeParse(localStorage.getItem(PRACTICE_KEY), {})
  const completed = parsed?.completed && typeof parsed.completed === 'object'
    ? parsed.completed
    : {}
  const notes = parsed?.notes && typeof parsed.notes === 'object' ? parsed.notes : {}
  return {
    completed,
    notes,
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
  }
}

export function setPracticeCompleted(itemId, isCompleted) {
  const current = getPracticeState()
  const next = {
    ...current,
    completed: {
      ...current.completed,
      [itemId]: !!isCompleted,
    },
    updatedAt: new Date().toISOString(),
  }
  try {
    localStorage.setItem(PRACTICE_KEY, JSON.stringify(next))
  } catch (e) {
    console.warn('Could not save practice state:', e)
  }
  return getPracticeState()
}

export function setPracticeNote(itemId, note) {
  const current = getPracticeState()
  const next = {
    ...current,
    notes: {
      ...current.notes,
      [itemId]: String(note ?? ''),
    },
    updatedAt: new Date().toISOString(),
  }
  try {
    localStorage.setItem(PRACTICE_KEY, JSON.stringify(next))
  } catch (e) {
    console.warn('Could not save practice note:', e)
  }
  return getPracticeState()
}

export function getAssessmentAttempts() {
  const parsed = safeParse(localStorage.getItem(ASSESSMENT_KEY), [])
  return Array.isArray(parsed) ? parsed : []
}

export function addAssessmentAttempt(attempt) {
  const attempts = getAssessmentAttempts()
  const id = `ass_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
  const createdAt = new Date().toISOString()
  const next = [
    {
      id,
      createdAt,
      type: String(attempt?.type ?? 'assessment'),
      title: String(attempt?.title ?? 'Assessment'),
      score: Number.isFinite(attempt?.score) ? attempt.score : 0,
      total: Number.isFinite(attempt?.total) ? attempt.total : 0,
      durationSec: Number.isFinite(attempt?.durationSec) ? attempt.durationSec : null,
      meta: attempt?.meta && typeof attempt.meta === 'object' ? attempt.meta : null,
    },
    ...attempts,
  ].slice(0, 50)

  try {
    localStorage.setItem(ASSESSMENT_KEY, JSON.stringify(next))
  } catch (e) {
    console.warn('Could not save assessment attempts:', e)
  }
  return getAssessmentAttempts()
}

export function clearAssessmentAttempts() {
  try {
    localStorage.removeItem(ASSESSMENT_KEY)
  } catch (e) {
    console.warn('Could not clear assessment attempts:', e)
  }
  return []
}

