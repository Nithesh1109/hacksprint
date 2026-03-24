import { useState } from 'react'

export default function ResponseCard({ response, query, onSaveToBlockchain, saving }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(response)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const wordCount = Math.ceil(response.split(/\s+/).length)

  return (
    <div className="glass rounded-xl p-6 border border-white/10 card-enter space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">🤖</span>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">AI Response</h3>
        </div>
        <button
          onClick={handleCopy}
          className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-sm text-[var(--text-muted)] hover:bg-white/10 hover:text-[var(--text-primary)] transition-all duration-300"
        >
          {copied ? '✓ Copied!' : '📋 Copy'}
        </button>
      </div>

      {/* Response Text */}
      <div
        className="bg-[var(--bg-elevated)] rounded-lg p-4 max-h-[300px] overflow-y-auto border-l-2 border-[var(--accent-blue)]"
        style={{
          lineHeight: '1.6',
          color: 'var(--text-primary)'
        }}
      >
        {response}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-white/10 pt-4">
        <span className="text-sm text-[var(--text-muted)]">~{wordCount} words</span>
        
        <button
          onClick={onSaveToBlockchain}
          disabled={saving}
          className="px-4 py-2 bg-[var(--accent-emerald)] text-white rounded-xl font-semibold hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          style={{
            boxShadow: saving ? 'none' : 'none'
          }}
        >
          {saving ? (
            <>
              <span className="inline-block animate-spin">⚙️</span>
              Saving...
            </>
          ) : (
            <>
              <span>🔗</span>
              Save to Blockchain
            </>
          )}
        </button>
      </div>
    </div>
  )
}
