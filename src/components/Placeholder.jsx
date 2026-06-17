import { Link } from 'react-router-dom'
import './Placeholder.css'

// Simple placeholder used by screens that are part of the navigation scaffold
// but will be implemented in a later milestone (4.5).
export default function Placeholder({ icon, title, description }) {
  return (
    <div className="page">
      <div className="placeholder card">
        <span className="placeholder-icon">{icon}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <p className="placeholder-note">
          🚧 This screen is part of the navigation scaffold and will be
          implemented in the next milestone.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  )
}
