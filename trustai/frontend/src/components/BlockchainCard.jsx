import { useState } from 'react'

export default function BlockchainCard({ txHash, query, timestamp }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(txHash)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatDate = (iso) => {
    const date = new Date(iso)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const truncateQuery = (q) => q.length > 40 ? q.slice(0, 40) + '...' : q

  const explorerUrl = `https://explorer-sphinx.shardeum.org/transaction/${txHash}`

  return (
    <div className="glass rounded-xl p-6 border-2 border-[var(--accent-emerald)]/30 card-enter space-y-4"
      style={{
        boxShadow: '0 0 20px rgba(16, 185, 129, 0.2)'
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-4">
        <span className="text-xl">✓</span>
        <h3 className="text-lg font-semibold text-[var(--accent-emerald)]">Logged on Blockchain</h3>
      </div>

      {/* Grid Info */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide mb-1">Query</p>
          <p className="text-sm text-[var(--text-primary)]">{truncateQuery(query)}</p>
        </div>
        <div>
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide mb-1">Timestamp</p>
          <p className="text-sm text-[var(--text-primary)] font-mono">{formatDate(timestamp)}</p>
        </div>
        <div>
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide mb-1">Network</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[var(--accent-emerald)] rounded-full"></span>
            <p className="text-sm text-[var(--text-primary)]">Shardeum Sphinx</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide mb-1">Status</p>
          <span className="inline-block px-2 py-1 bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/30 rounded-full text-xs text-[var(--accent-emerald)]">
            Confirmed
          </span>
        </div>
      </div>

      {/* Transaction Hash */}
      <div className="bg-[var(--bg-elevated)] rounded-lg p-4 space-y-3 border border-white/10">
        <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Transaction Hash</p>
        <div className="flex items-center justify-between gap-2">
          <code className="font-mono text-sm text-[var(--accent-blue)] break-all">
            {txHash}
          </code>
          <button
            onClick={handleCopy}
            className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-[var(--text-muted)] hover:bg-white/10 hover:text-[var(--text-primary)] transition-all duration-300 flex-shrink-0"
          >
            {copied ? '✓' : '📋'}
          </button>
        </div>
      </div>

      {/* Explorer Link */}
      <a
        href={explorerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-[var(--accent-emerald)] hover:text-[var(--accent-emerald)] text-sm font-medium hover:translate-x-1 transition-transform duration-300"
      >
        View on Explorer
        <span>→</span>
      </a>
    </div>
  )
}
