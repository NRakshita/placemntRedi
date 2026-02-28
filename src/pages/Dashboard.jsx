import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '../components/ui/card'
import { PRACTICE_TRACKS } from '../data/practiceBank'
import { getAssessmentAttempts, getPracticeState } from '../lib/userData'
import { TrendingUp, Zap, Award, Flame, Target, ArrowRight } from 'lucide-react'

const SKILL_DATA = [
  { subject: 'DSA', value: 75, fullMark: 100 },
  { subject: 'System Design', value: 60, fullMark: 100 },
  { subject: 'Communication', value: 80, fullMark: 100 },
  { subject: 'Resume', value: 85, fullMark: 100 },
  { subject: 'Aptitude', value: 70, fullMark: 100 },
]

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const DAYS_WITH_ACTIVITY = [0, 1, 2, 3]

const ASSESSMENTS = [
  { title: 'DSA Mock Test', time: 'Tomorrow, 10:00 AM' },
  { title: 'System Design Review', time: 'Wed, 2:00 PM' },
  { title: 'HR Interview Prep', time: 'Friday, 11:00 AM' },
]

const CARD_GLASS =
  'rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-lg overflow-hidden'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.03 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

function getScoreColor(score) {
  if (score < 50) return { stroke: 'hsl(0, 70%, 50%)', text: 'text-score-low' }
  if (score < 75) return { stroke: 'hsl(45, 90%, 50%)', text: 'text-score-mid' }
  return { stroke: 'hsl(142, 70%, 45%)', text: 'text-score-high' }
}

function OverallReadiness() {
  const score = 72
  const max = 100
  const size = 180
  const strokeWidth = 14
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progress = score / max
  const strokeDashoffset = circumference * (1 - progress)
  const { stroke: scoreStroke, text: scoreText } = getScoreColor(score)

  return (
    <motion.div variants={itemVariants}>
      <Card className={`${CARD_GLASS} transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold text-gray-900">Overall Readiness</CardTitle>
          <CardDescription className="text-sm">Your placement preparation score</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center pt-2">
          <div className="relative" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="transform -rotate-90" aria-hidden>
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="rgba(0,0,0,0.06)"
                strokeWidth={strokeWidth}
              />
              <motion.circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={scoreStroke}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-3xl font-bold text-gray-900 ${scoreText}`}>
                {score}/{max}
              </span>
              <span className="text-xs text-gray-500 mt-1 font-medium">Readiness Score</span>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-sm font-medium text-score-high">
            <TrendingUp className="w-4 h-4" aria-hidden />
            <span>+8 from last week</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function SkillBreakdown() {
  const [hovered, setHovered] = useState(null)

  return (
    <motion.div variants={itemVariants}>
      <Card
        className={`${CARD_GLASS} transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(null)}
      >
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold text-gray-900">Skill Breakdown</CardTitle>
          <CardDescription className="text-sm">Performance across key areas</CardDescription>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart
                data={SKILL_DATA}
                style={{ filter: hovered ? 'drop-shadow(0 4px 12px rgba(0,0,0,0.08))' : undefined }}
              >
                <PolarGrid stroke="rgba(0,0,0,0.08)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#374151', fontSize: 12, fontWeight: 500 }}
                />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 10 }} />
                <Radar
                  name="Score"
                  dataKey="value"
                  stroke="hsl(245, 58%, 51%)"
                  fill="hsl(245, 58%, 51%)"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid rgba(0,0,0,0.08)',
                    boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15)',
                    padding: '10px 14px',
                  }}
                  formatter={(value) => [`${value}/100`, 'Score']}
                  labelFormatter={(label) => label}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
            {SKILL_DATA.map((row) => (
              <div key={row.subject} className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-700 w-28 shrink-0" title={`${row.subject}: ${row.value}/100`}>
                  {row.subject}
                </span>
                <div className="flex-1 h-2 bg-gray-200/80 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary/80"
                    initial={{ width: 0 }}
                    animate={{ width: `${row.value}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                </div>
                <span className="text-xs font-semibold text-gray-600 w-8">{row.value}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function ContinuePractice() {
  const practice = useMemo(() => getPracticeState(), [])
  const { completed, total } = useMemo(() => {
    const items = PRACTICE_TRACKS.flatMap((t) => t.items)
    const total = items.length
    const completed = items.reduce((acc, it) => acc + (practice.completed?.[it.id] ? 1 : 0), 0)
    return { completed, total }
  }, [practice.completed])
  const progress = total === 0 ? 0 : (completed / total) * 100

  return (
    <motion.div variants={itemVariants}>
      <Card className={`${CARD_GLASS} transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold text-gray-900">Continue Practice</CardTitle>
          <CardDescription className="text-sm">Pick up where you left off</CardDescription>
        </CardHeader>
        <CardContent className="pt-2">
          <p className="font-medium text-gray-900 mb-3">Your practice checklist</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>{completed}/{total} completed</span>
            </div>
            <div className="h-2.5 bg-gray-200/80 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6 }}
                style={{ maxWidth: '100%' }}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-2">
          <Link
            to="/dashboard/practice"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-xl transition-colors shadow-sm"
          >
            Continue
            <ArrowRight className="w-4 h-4" />
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

function WeeklyGoals() {
  const solved = 12
  const goal = 20
  const progress = (solved / goal) * 100

  return (
    <motion.div variants={itemVariants}>
      <Card className={`${CARD_GLASS} transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold text-gray-900">Weekly Goals</CardTitle>
          <CardDescription className="text-sm">This week&apos;s progress</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-2">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-700 font-medium">Problems Solved</span>
              <span className="font-semibold text-gray-900">{solved}/{goal} this week</span>
            </div>
            <div className="h-2.5 bg-gray-200/80 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </div>
          <div className="flex justify-between items-center gap-2">
            {WEEK_DAYS.map((day, i) => (
              <div key={day} className="flex flex-col items-center gap-1">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-semibold transition-colors ${
                    DAYS_WITH_ACTIVITY.includes(i) ? 'bg-primary text-white shadow-sm' : 'bg-gray-200/80 text-gray-500'
                  }`}
                >
                  {day.slice(0, 1)}
                </div>
                <span className="text-xs text-gray-500">{day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function NextBestAction() {
  const weakestSkill = SKILL_DATA.reduce((acc, curr) => (curr.value < (acc?.value ?? 101) ? curr : acc), null)
  const recommended = weakestSkill
    ? `Focus on ${weakestSkill.subject}: aim for 2–3 practice sessions this week.`
    : 'Keep maintaining your skills with regular practice.'

  return (
    <motion.div variants={itemVariants}>
      <Card className={`${CARD_GLASS} transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5`}>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg font-semibold text-gray-900">Next Best Action</CardTitle>
          </div>
          <CardDescription className="text-sm">Recommended focus for maximum impact</CardDescription>
        </CardHeader>
        <CardContent className="pt-2 space-y-4">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Weakest skill</p>
            <p className="mt-1 font-semibold text-gray-900">
              {weakestSkill ? `${weakestSkill.subject} (${weakestSkill.value}%)` : 'All on track'}
            </p>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">{recommended}</p>
          <Link
            to="/dashboard/practice"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-xl transition-colors shadow-sm"
          >
            <Zap className="w-4 h-4" />
            Quick Start
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function Achievements() {
  const level = 3
  const streak = 7
  const currentXp = 240
  const nextLevelXp = 300
  const levelProgress = (currentXp / nextLevelXp) * 100
  const badges = ['first_analysis', 'week_streak', 'practice_5']

  return (
    <motion.div variants={itemVariants}>
      <Card className={`${CARD_GLASS} transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5`}>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg font-semibold text-gray-900">Achievements</CardTitle>
          </div>
          <CardDescription className="text-sm">Level up and keep your streak</CardDescription>
        </CardHeader>
        <CardContent className="pt-2 space-y-4">
          <div className="flex items-center gap-3 flex-wrap">
            {badges.map((b, i) => (
              <motion.div
                key={b}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center"
                title={b.replace(/_/g, ' ')}
              >
                <Award className="w-5 h-5 text-primary" />
              </motion.div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-gray-500">Current Level</p>
              <p className="text-xl font-bold text-gray-900">Level {level}</p>
            </div>
            <div className="flex items-center gap-1.5 text-amber-600">
              <Flame className="w-5 h-5" />
              <span className="font-semibold">{streak} day streak</span>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>Progress to Level {level + 1}</span>
              <span>{currentXp} / {nextLevelXp} XP</span>
            </div>
            <div className="h-2 rounded-full bg-gray-200/80 overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${levelProgress}%` }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function UpcomingAssessments() {
  const attempts = useMemo(() => getAssessmentAttempts(), [])
  const last = attempts[0] || null

  return (
    <motion.div variants={itemVariants}>
      <Card className={`${CARD_GLASS} transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold text-gray-900">Upcoming Assessments</CardTitle>
          <CardDescription className="text-sm">Your scheduled sessions</CardDescription>
        </CardHeader>
        <CardContent className="pt-2">
          <ul className="space-y-4">
            {ASSESSMENTS.map((item) => (
              <li
                key={item.title}
                className="flex justify-between items-start gap-4 py-3 border-b border-gray-100 last:border-0 last:pb-0 first:pt-0"
              >
                <span className="font-medium text-gray-900">{item.title}</span>
                <span className="text-sm text-gray-500 shrink-0">{item.time}</span>
              </li>
            ))}
          </ul>
          {last && (
            <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500">
              Latest attempt: <span className="font-medium text-gray-700">{last.title}</span> • {last.score}/{last.total}
            </div>
          )}
        </CardContent>
        <CardFooter className="pt-2">
          <Link
            to="/dashboard/assessments"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 bg-white/80 hover:bg-gray-50 text-sm font-medium rounded-xl transition-colors"
          >
            Open Assessments
            <ArrowRight className="w-4 h-4" />
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

export default function Dashboard() {
  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
        <p className="text-gray-600 text-sm sm:text-base">Overview of your placement readiness</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OverallReadiness />
        <SkillBreakdown />
        <ContinuePractice />
        <WeeklyGoals />
        <NextBestAction />
        <Achievements />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <motion.div variants={itemVariants}>
            <Link to="/dashboard/analyze">
              <Card
                className={`${CARD_GLASS} transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 hover:border-primary/30 cursor-pointer`}
              >
                <CardContent className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">Analyze Job Description</h3>
                    <p className="text-sm text-gray-600 mt-0.5">Get a tailored preparation plan from any JD</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm">
                    Go to analyzer
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        </div>
        <div className="lg:col-span-2">
          <UpcomingAssessments />
        </div>
      </div>
    </motion.div>
  )
}
