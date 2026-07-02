import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { saveQuizResult } from '../data/progress.js'
import DataStatus from '../components/DataStatus.jsx'
import './LessonDetail.css'

export default function LessonDetail() {
  const { lessonId } = useParams()
  const lessonsReq = useFetch('/api/lessons.json')
  const contentReq = useFetch('/api/lesson-content.json')

  // Flow state
  const [stage, setStage] = useState('learn') // 'learn' | 'quiz' | 'result'
  const [learnPage, setLearnPage] = useState(0)
  const [quizIndex, setQuizIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  // When the lesson was opened — used to measure real time spent.
  const startedAt = useRef(Date.now())

  const content = contentReq.data?.[lessonId]

  // Once the quiz content arrives, prepare one answer slot per question.
  useEffect(() => {
    if (content) setAnswers(Array(content.quiz.length).fill(null))
  }, [content])

  const loading = lessonsReq.loading || contentReq.loading
  const error = lessonsReq.error || contentReq.error

  if (loading || error) {
    return (
      <div className="page">
        <DataStatus loading={loading} error={error} />
      </div>
    )
  }

  const lesson = lessonsReq.data.find((l) => l.id === lessonId)

  // ----- guards -----
  if (!lesson) {
    return (
      <div className="page">
        <div className="page-header">
          <h1>Lesson not found</h1>
          <p>The lesson you are looking for does not exist.</p>
        </div>
        <Link to="/lessons" className="btn btn-primary">
          Back to Lessons
        </Link>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="page">
        <div className="page-header">
          <h1>
            {lesson.icon} {lesson.title}
          </h1>
          <p>{lesson.description}</p>
        </div>
        <div className="card">
          <p style={{ color: 'var(--color-text-muted)' }}>
            🚧 The content for this lesson has not been written yet.
          </p>
          <Link to="/lessons" className="btn btn-secondary">
            Back to Lessons
          </Link>
        </div>
      </div>
    )
  }

  const { pages, quiz } = content

  // ----- handlers -----
  const selectAnswer = (optionIndex) => {
    setAnswers((prev) => {
      const next = [...prev]
      next[quizIndex] = optionIndex
      return next
    })
  }

  const score = answers.filter((a, i) => a === quiz[i].answer).length

  const restart = () => {
    setStage('learn')
    setLearnPage(0)
    setQuizIndex(0)
    setAnswers(Array(quiz.length).fill(null))
  }

  // ----- LEARN stage -----
  if (stage === 'learn') {
    const page = pages[learnPage]
    const isLast = learnPage === pages.length - 1
    return (
      <div className="page lesson-detail">
        <Header lesson={lesson} step={`Page ${learnPage + 1} of ${pages.length}`} />
        <ProgressBar current={learnPage + 1} total={pages.length} />

        <div className="card lesson-page">
          <h2>{page.title}</h2>
          {page.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {page.bullets && (
            <ul>
              {page.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="lesson-nav">
          <button
            className="btn btn-secondary"
            onClick={() => setLearnPage((p) => p - 1)}
            disabled={learnPage === 0}
          >
            ← Previous
          </button>
          {isLast ? (
            <button className="btn btn-primary" onClick={() => setStage('quiz')}>
              Start Quiz →
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={() => setLearnPage((p) => p + 1)}
            >
              Next →
            </button>
          )}
        </div>
      </div>
    )
  }

  // ----- QUIZ stage -----
  if (stage === 'quiz') {
    const q = quiz[quizIndex]
    const selected = answers[quizIndex] ?? null
    const isLast = quizIndex === quiz.length - 1
    return (
      <div className="page lesson-detail">
        <Header
          lesson={lesson}
          step={`Question ${quizIndex + 1} of ${quiz.length}`}
        />
        <ProgressBar current={quizIndex + 1} total={quiz.length} />

        <div className="card quiz-page">
          <h2 className="quiz-question">{q.question}</h2>
          <div className="quiz-options">
            {q.options.map((option, i) => (
              <button
                key={i}
                className={`quiz-option ${selected === i ? 'is-selected' : ''}`}
                onClick={() => selectAnswer(i)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="lesson-nav">
          <button
            className="btn btn-secondary"
            onClick={() => setQuizIndex((i) => i - 1)}
            disabled={quizIndex === 0}
          >
            ← Previous
          </button>
          {isLast ? (
            <button
              className="btn btn-primary"
              onClick={() => {
                const timeSpentSec = Math.round(
                  (Date.now() - startedAt.current) / 1000,
                )
                saveQuizResult(lessonId, score, quiz.length, timeSpentSec)
                setStage('result')
              }}
              disabled={selected === null}
            >
              Finish
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={() => setQuizIndex((i) => i + 1)}
              disabled={selected === null}
            >
              Next →
            </button>
          )}
        </div>
      </div>
    )
  }

  // ----- RESULT stage -----
  const percentage = Math.round((score / quiz.length) * 100)
  return (
    <div className="page lesson-detail">
      <Header lesson={lesson} step="Results" />

      <div className="card result-summary">
        <div className="result-score">
          {score} / {quiz.length}
        </div>
        <p className="result-percentage">{percentage}% correct</p>
        <p className="result-message">
          {percentage === 100
            ? '🎉 Perfect! You spotted every trick.'
            : percentage >= 60
              ? '👍 Good job — review the ones you missed below.'
              : '📚 Keep practising — check the explanations below.'}
        </p>
      </div>

      <div className="result-review">
        {quiz.map((q, i) => {
          const correct = answers[i] === q.answer
          return (
            <div
              key={i}
              className={`card review-item ${correct ? 'is-correct' : 'is-wrong'}`}
            >
              <p className="review-question">
                {correct ? '✓' : '✗'} {q.question}
              </p>
              <p className="review-answer">
                Your answer: {q.options[answers[i]]}
              </p>
              {!correct && (
                <p className="review-correct">
                  Correct answer: {q.options[q.answer]}
                </p>
              )}
              <p className="review-explanation">{q.explanation}</p>
            </div>
          )
        })}
      </div>

      <div className="lesson-nav">
        <button className="btn btn-secondary" onClick={restart}>
          ↻ Retry
        </button>
        <Link to="/lessons" className="btn btn-primary">
          Back to Lessons
        </Link>
      </div>
    </div>
  )
}

// ----- small presentational helpers -----
function Header({ lesson, step }) {
  return (
    <div className="lesson-detail-header">
      <Link to="/lessons" className="lesson-back">
        ← Lessons
      </Link>
      <h1>
        {lesson.icon} {lesson.title}
      </h1>
      <span className="lesson-step">{step}</span>
    </div>
  )
}

function ProgressBar({ current, total }) {
  return (
    <div className="lesson-progress-bar">
      <div
        className="lesson-progress-fill"
        style={{ width: `${(current / total) * 100}%` }}
      />
    </div>
  )
}
