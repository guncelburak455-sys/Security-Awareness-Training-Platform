import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { isLessonCompleted } from '../data/progress.js'
import DataStatus from '../components/DataStatus.jsx'
import './Home.css'

export default function Home() {
  const { data: lessons, loading, error } = useFetch('/api/lessons.json')
  const { data: phishingEmails } = useFetch('/api/phishing-emails.json')

  if (loading || error) {
    return (
      <div className="page">
        <DataStatus loading={loading} error={error} />
      </div>
    )
  }

  const completed = lessons.filter((l) => isLessonCompleted(l.id)).length
  const progress = Math.round((completed / lessons.length) * 100)
  const totalQuestions = lessons.reduce((sum, l) => sum + l.questions, 0)

  const stats = [
    { label: 'Lessons', value: `${lessons.length}` },
    { label: 'Quiz Questions', value: `${totalQuestions}` },
    { label: 'Phishing Examples', value: `${phishingEmails?.length ?? '…'}` },
    { label: 'Progress Tracking', value: 'Live' },
  ]

  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <span className="hero-tag">Free Security Training</span>
          <h1>Learn to protect yourself from cyber threats</h1>
          <p>
            Interactive lessons, quizzes, and real phishing examples to build
            your cybersecurity awareness.
          </p>
          <div className="hero-actions">
            <Link to="/lessons" className="btn btn-primary">
              Start Learning
            </Link>
            <Link to="/lessons" className="btn btn-secondary">
              View Lessons
            </Link>
          </div>
        </div>

        <div className="hero-stats">
          {stats.map((s) => (
            <div className="hero-stat" key={s.label}>
              <span className="hero-stat-value">{s.value}</span>
              <span className="hero-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Lesson topics */}
      <section>
        <h2 className="section-title">Lesson Topics</h2>
        <div className="topic-grid">
          {lessons.map((lesson) => (
            <Link to="/lessons" className="topic card" key={lesson.id}>
              <span className="topic-icon">{lesson.icon}</span>
              <span className="topic-title">{lesson.title}</span>
              <span className="topic-meta">{lesson.questions} questions</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Progress */}
      <section className="progress-section card">
        <div className="progress-head">
          <span>Your progress</span>
          <span>
            {completed} of {lessons.length} lessons completed
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </section>
    </div>
  )
}
