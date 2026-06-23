import { Link } from 'react-router-dom'
import './LessonCard.css'

// state: 'completed' | 'available' | 'locked'
export default function LessonCard({ lesson, state }) {
  const isCompleted = state === 'completed'
  const isLocked = state === 'locked'

  return (
    <article className="lesson-card card">
      <div className="lesson-card-top">
        <span className="lesson-card-icon">{lesson.icon}</span>
        <span
          className={`lesson-card-status ${
            isCompleted ? 'is-completed' : 'is-pending'
          }`}
        >
          {isCompleted ? '✓ Completed' : '○ Not started'}
        </span>
      </div>

      <h3 className="lesson-card-title">{lesson.title}</h3>
      <p className="lesson-card-desc">{lesson.description}</p>

      <div className="lesson-card-meta">
        <span>⏱ {lesson.duration} min</span>
        <span>📝 {lesson.questions} quiz questions</span>
      </div>

      {isLocked ? (
        <button className="btn btn-secondary" disabled>
          Coming Soon
        </button>
      ) : (
        <Link
          to={`/lessons/${lesson.id}`}
          className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
        >
          {isCompleted ? 'Review' : 'Start Lesson'}
        </Link>
      )}
    </article>
  )
}
