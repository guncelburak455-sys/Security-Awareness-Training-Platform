import { lessons } from '../data/lessons.js'
import { lessonContent } from '../data/lessonContent.js'
import { isLessonCompleted } from '../data/progress.js'
import LessonCard from '../components/LessonCard.jsx'
import './Lessons.css'

export default function Lessons() {
  const getState = (lesson) => {
    if (isLessonCompleted(lesson.id)) return 'completed'
    if (lessonContent[lesson.id]) return 'available'
    return 'locked'
  }

  const completed = lessons.filter((l) => isLessonCompleted(l.id)).length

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
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            state={getState(lesson)}
          />
        ))}
      </div>
    </div>
  )
}
