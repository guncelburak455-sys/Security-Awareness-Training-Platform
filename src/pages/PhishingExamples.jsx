import { useState } from 'react'
import useFetch from '../hooks/useFetch.js'
import DataStatus from '../components/DataStatus.jsx'
import './PhishingExamples.css'

const typeIcons = {
  EMAIL: '✉️',
  SMS: '💬',
}

export default function PhishingExamples() {
  const { data: phishingEmails, loading, error } = useFetch('/api/phishing-emails.json')
  const [selectedId, setSelectedId] = useState(null)
  const [showRedFlags, setShowRedFlags] = useState(false)

  if (loading || error) {
    return (
      <div className="page">
        <DataStatus loading={loading} error={error} />
      </div>
    )
  }

  // Default to the first email until the user picks one.
  const selected =
    phishingEmails.find((e) => e.id === selectedId) || phishingEmails[0]

  const handleSelect = (id) => {
    setSelectedId(id)
    setShowRedFlags(false)
  }

  return (
    <div className="page">
      {/* Page header */}
      <div className="page-header">
        <h1>🎣 Phishing Examples</h1>
        <p>Learn to identify phishing attempts by examining real-world examples.</p>
      </div>

      {/* Warning Banner */}
      <div className="phishing-banner" role="alert">
        <span className="phishing-banner-icon">⚠️</span>
        <div>
          <h3>Educational Purpose Only</h3>
          <p>
            These are real examples of phishing attempts. Never click on suspicious
            links or provide personal information to unverified sources.
          </p>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="phishing-layout">
        {/* Left: Email List */}
        <div className="phishing-list" role="listbox" aria-label="Phishing email examples">
          {phishingEmails.map((email) => (
            <div
              key={email.id}
              id={`phishing-item-${email.id}`}
              className={`phishing-list-item ${
                email.id === selectedId ? 'is-selected' : ''
              }`}
              role="option"
              aria-selected={email.id === selectedId}
              tabIndex={0}
              onClick={() => handleSelect(email.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleSelect(email.id)
                }
              }}
            >
              <span className="phishing-list-icon">
                {typeIcons[email.type] || '✉️'}
              </span>
              <div className="phishing-list-info">
                <div className="phishing-list-subject">{email.subject}</div>
                <div className="phishing-list-sender">From: {email.sender}</div>
                <span
                  className={`phishing-badge phishing-badge--${email.difficulty.toLowerCase()}`}
                >
                  {email.difficulty}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Email Preview */}
        {selected ? (
          <div className="phishing-preview" id="phishing-preview-panel">
            {/* Preview Header */}
            <div className="phishing-preview-header">
              <div className="phishing-preview-type">
                <span className="phishing-preview-type-icon">
                  {typeIcons[selected.type] || '✉️'}
                </span>
                {selected.type}
              </div>
              <h2 className="phishing-preview-subject">{selected.subject}</h2>
              <div className="phishing-preview-from">
                <strong>From:</strong>
                <span className="phishing-sender-highlight">
                  {selected.sender}
                </span>
              </div>
            </div>

            {/* Email Body */}
            <div className="phishing-preview-body">
              <div className="phishing-email-content">{selected.body}</div>
            </div>

            {/* Red Flags Toggle */}
            <button
              className="phishing-toggle-btn"
              id="toggle-red-flags"
              onClick={() => setShowRedFlags((v) => !v)}
              aria-expanded={showRedFlags}
              aria-controls="red-flags-section"
            >
              <span className="toggle-icon">{showRedFlags ? '🔒' : '👁️'}</span>
              {showRedFlags ? 'Hide Red Flags' : 'Show Red Flags'}
            </button>

            {/* Red Flags Content */}
            <div
              id="red-flags-section"
              className={`phishing-redflags ${showRedFlags ? 'is-open' : ''}`}
              role="region"
              aria-label="Red flags warning signs"
            >
              <div className="phishing-redflags-inner">
                <div className="phishing-redflags-title">
                  <span className="phishing-redflags-title-icon">⛔</span>
                  Red Flags – Warning Signs
                </div>
                <ul className="phishing-redflags-list">
                  {selected.redFlags.map((flag, i) => (
                    <li key={i}>{flag}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="phishing-empty">
            <span className="phishing-empty-icon">📧</span>
            <h3>Select an email</h3>
            <p>Choose a phishing example from the list to view its details.</p>
          </div>
        )}
      </div>
    </div>
  )
}
