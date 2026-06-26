// Simple progress tracking persisted in the browser via localStorage.
// Shape: { quizScores: { [lessonId]: { score, total, completedAt } } }
const STORAGE_KEY = 'securelearn-progress'

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : { quizScores: {} }
  } catch {
    return { quizScores: {} }
  }
}

function write(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    /* storage unavailable — ignore */
  }
}

export function getProgress() {
  return read()
}

// Save (or overwrite) the result of a lesson quiz.
// timeSpentSec is the real time the learner spent on the lesson.
export function saveQuizResult(lessonId, score, total, timeSpentSec = 0) {
  const data = read()
  data.quizScores[lessonId] = {
    score,
    total,
    timeSpentSec,
    completedAt: new Date().toISOString(),
  }
  write(data)
}

export function isLessonCompleted(lessonId) {
  return Boolean(read().quizScores[lessonId])
}

export function resetProgress() {
  write({ quizScores: {} })
}
