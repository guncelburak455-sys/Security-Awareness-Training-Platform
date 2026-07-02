import useFetch from '../hooks/useFetch.js'
import { getProgress, resetProgress } from '../data/progress.js'
import DataStatus from '../components/DataStatus.jsx'
import './Dashboard.css'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function timeAgo(iso) {
  if (!iso) return 'Recently'
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins} min ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs} h ago`
  const days = Math.floor(hrs / 24)
  return days === 1 ? 'Yesterday' : `${days} days ago`
}

export default function Dashboard() {
  const { data: lessons, loading, error } = useFetch('/api/lessons.json')

  if (loading || error) {
    return (
      <div className="page">
        <DataStatus loading={loading} error={error} />
      </div>
    )
  }

  const { quizScores } = getProgress()
  const entries = Object.entries(quizScores) // [lessonId, {score, total, completedAt}]

  const totalLessons = lessons.length
  const completedCount = entries.length
  const progress = totalLessons
    ? Math.round((completedCount / totalLessons) * 100)
    : 0

  // Average quiz score (%)
  const percentages = entries.map(([, r]) =>
    r.total ? (r.score / r.total) * 100 : 0,
  )
  const averageScore = percentages.length
    ? Math.round(percentages.reduce((a, b) => a + b, 0) / percentages.length)
    : 0

  // Minutes spent = real time the learner actually spent (tracked per lesson)
  const totalSeconds = entries.reduce(
    (sum, [, r]) => sum + (r.timeSpentSec || 0),
    0,
  )
  const minutesSpent =
    totalSeconds === 0
      ? 0
      : totalSeconds < 60
        ? '<1'
        : Math.round(totalSeconds / 60)

  // Active days = distinct calendar days with activity
  const activeDays = new Set(
    entries.map(([, r]) => r.completedAt?.slice(0, 10)).filter(Boolean),
  ).size

  // Weekly activity: completions per weekday (Mon..Sun)
  const weekdayCounts = [0, 0, 0, 0, 0, 0, 0]
  entries.forEach(([, r]) => {
    if (!r.completedAt) return
    const js = new Date(r.completedAt).getDay() // 0=Sun..6=Sat
    weekdayCounts[js === 0 ? 6 : js - 1] += 1
  })
  const maxCount = Math.max(1, ...weekdayCounts)
  const weeklyActivity = WEEKDAYS.map((day, i) => ({
    day,
    value: Math.round((weekdayCounts[i] / maxCount) * 100),
  }))

  // Recent activity (newest first)
  const recentActivity = entries
    .map(([id, r]) => ({
      id,
      title: lessons.find((l) => l.id === id)?.title || id,
      score: r.total ? Math.round((r.score / r.total) * 100) : 0,
      completedAt: r.completedAt,
    }))
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
    .slice(0, 5)

  // Achievements (derived from real progress)
  const hasPerfect = entries.some(([, r]) => r.total > 0 && r.score === r.total)
  const achievements = [
    {
      icon: '🏆',
      title: 'First Lesson',
      desc: 'Complete your first lesson',
      unlocked: completedCount >= 1,
    },
    {
      icon: '🥇',
      title: 'Perfect Score',
      desc: 'Get 100% on a quiz',
      unlocked: hasPerfect,
    },
    {
      icon: '📚',
      title: 'Halfway There',
      desc: 'Complete half of the lessons',
      unlocked: completedCount >= Math.ceil(totalLessons / 2),
    },
  ]

  const metrics = [
    { icon: '✅', value: `${completedCount}/${totalLessons}`, label: 'Completed Lessons' },
    { icon: '🎯', value: `${averageScore}%`, label: 'Average Quiz Score' },
    { icon: '⏱', value: `${minutesSpent}`, label: 'Minutes Spent' },
    { icon: '🔥', value: `${activeDays}`, label: 'Active Days' },
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1>Your Dashboard</h1>
        <p>Track your learning progress and achievements</p>
      </div>

      {/* Metric cards */}
      <div className="metric-grid">
        {metrics.map((m) => (
          <div className="metric card" key={m.label}>
            <span className="metric-icon">{m.icon}</span>
            <span className="metric-value">{m.value}</span>
            <span className="metric-label">{m.label}</span>
          </div>
        ))}
      </div>

      {/* Weekly activity + overall progress */}
      <div className="dashboard-row">
        <div className="card">
          <h3>Weekly Activity</h3>
          <div className="bar-chart">
            {weeklyActivity.map((d) => (
              <div className="bar-col" key={d.day}>
                <div className="bar" style={{ height: `${d.value}%` }} />
                <span className="bar-label">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card progress-card">
          <h3>Overall Progress</h3>
          <div className="progress-circle" style={{ '--p': progress }}>
            <span>{progress}%</span>
          </div>
          <p className="progress-caption">
            {completedCount} of {totalLessons} lessons completed
          </p>
        </div>
      </div>

      {/* Recent activity + achievements */}
      <div className="dashboard-row">
        <div className="card">
          <h3>Recent Activity</h3>
          {recentActivity.length ? (
            recentActivity.map((a) => (
              <div className="activity-row" key={a.id}>
                <div>
                  <strong>{a.title}</strong>
                  <div className="activity-meta">{timeAgo(a.completedAt)}</div>
                </div>
                <span className="activity-score">{a.score}%</span>
              </div>
            ))
          ) : (
            <p className="dashboard-empty">
              No activity yet — finish a lesson quiz to see it here.
            </p>
          )}
        </div>

        <div className="card">
          <h3>Achievements</h3>
          <div className="achievement-grid">
            {achievements.map((a) => (
              <div
                className={`achievement ${a.unlocked ? '' : 'is-locked'}`}
                key={a.title}
              >
                <span className="achievement-icon">{a.icon}</span>
                <strong>{a.title}</strong>
                <span className="achievement-desc">{a.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {completedCount > 0 && (
        <button
          className="dashboard-reset"
          onClick={() => {
            resetProgress()
            window.location.reload()
          }}
        >
          Reset progress
        </button>
      )}
    </div>
  )
}
