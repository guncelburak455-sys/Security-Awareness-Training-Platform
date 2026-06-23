import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Lessons from './pages/Lessons.jsx'
import LessonDetail from './pages/LessonDetail.jsx'
import Dashboard from './pages/Dashboard.jsx'
import PhishingExamples from './pages/PhishingExamples.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/lessons/:lessonId" element={<LessonDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/phishing" element={<PhishingExamples />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
