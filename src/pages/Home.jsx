import { Link } from 'react-router-dom'
import { lessons } from '../data/lessons.js'
import './Home.css'

const stats = [
  { label: 'Lessons', value: '5' },
  { label: 'Quiz Questions', value: '25+' },
  { label: 'Phishing Examples', value: '10+' },
  { label: 'Progress Tracking', value: 'Live' },
]

export default function Home() {
  const completed = lessons.filter((l) => l.status === 'completed').length
  const progress = Math.round((completed / lessons.length) * 100)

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
