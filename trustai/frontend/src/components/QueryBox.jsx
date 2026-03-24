import { useState } from 'react'
import StatusBadge from './StatusBadge'

export default function QueryBox({ onSubmit, loading }) {
  const [query, setQuery] = useState('')
  const maxChars = 500

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSubmit(query)
      setQuery('')
    }
  }

  const currentStatus = loading ? 'loading' : query.length > 0 ? 'idle' : 'idle'

  return (
    <section className="space-y-4 card-enter">
      <div className="flex items-center gap-3">
        <div className="h-6 w-1 bg-[var(--accent-blue)] rounded-full"></div>
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">Ask a Question</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value.slice(0, maxChars))}
            placeholder="e.g. How do I reset my password? What are your business hours?"
            className="w-full bg-[var(--bg-card)] border-2 border-[var(--border)] rounded-xl p-4 text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none transition-all duration-300 resize-none min-h-[120px]"
            style={{
              boxShadow: 'inset 0 0 0 1px var(--border)'
            }}
          />
          <div className="absolute bottom-3 right-3 text-xs text-[var(--text-muted)]">
            {query.length} / {maxChars}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <StatusBadge status={currentStatus} />
          
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="px-6 py-2 bg-[var(--accent-blue)] text-white rounded-xl font-semibold hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:glow-indigo flex items-center gap-2"
            style={{
              boxShadow: 'none'
            }}
          >
            {loading ? (
              <>
                <span className="inline-block animate-spin">⚙️</span>
                Processing...
              </>
            ) : (
              <>
                <span>✨</span>
                Ask AI
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  )
}
