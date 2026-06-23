import { lessons } from '../data/lessons.js'
import LessonCard from '../components/LessonCard.jsx'
import './Lessons.css'

export default function Lessons() {
  // Sequential progression: the first lesson that is not yet completed is the
  // "available" one (Start Lesson). Everything after it is locked (Coming Soon).
  const firstAvailableIndex = lessons.findIndex((l) => l.status !== 'completed')

  const getState = (lesson, index) => {
    if (lesson.status === 'completed') return 'completed'
    if (index === firstAvailableIndex) return 'available'
    return 'locked'
  }

  const completed = lessons.filter((l) => l.status === 'completed').length

  return (
    <div className="page">
      <div className="page-header">
        <h1>Security Awareness Lessons</h1>
        <p>
          Complete all lessons to build a strong foundation in cybersecurity
          awareness.
        </p>
      </div>

      <div className="lessons-progress">
        {completed} of {lessons.length} lessons completed
      </div>

      <div className="lessons-grid">
        {lessons.map((lesson, index) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            state={getState(lesson, index)}
          />
        ))}
      </div>
    </div>
  )
}
