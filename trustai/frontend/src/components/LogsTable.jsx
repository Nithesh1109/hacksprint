export default function LogsTable({ logs, loading }) {
  const getRelativeTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const seconds = Math.floor((now - date) / 1000)

    if (seconds < 60) return 'now'
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text
  }

  const explorerUrl = (txHash) => `https://explorer-sphinx.shardeum.org/transaction/${txHash}`

  if (loading) {
    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Interaction History</h2>
          <span className="text-sm text-[var(--text-muted)]">Loading...</span>
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-lg p-4 animate-pulse bg-white/5"></div>
          ))}
        </div>
      </section>
    )
  }

  if (logs.length === 0) {
    return (
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">Interaction History</h2>
        <div className="glass rounded-lg p-12 text-center border border-white/10">
          <p className="text-4xl mb-3">🗂️</p>
          <p className="text-[var(--text-muted)]">No logs yet. Ask a question and save to blockchain to get started!</p>
        </div>
      </section>
    )
  }

  const displayLogs = logs.slice(0, 5)
  const hasMore = logs.length > 5

  return (
    <section className="space-y-4 card-enter">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">Interaction History</h2>
        <span className="text-sm bg-[var(--accent-blue)]/10 border border-[var(--accent-blue)]/30 text-[var(--accent-blue)] px-3 py-1 rounded-full">
          {logs.length} entries
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 text-[var(--text-muted)] font-semibold">#</th>
              <th className="text-left py-3 px-4 text-[var(--text-muted)] font-semibold">Query</th>
              <th className="text-left py-3 px-4 text-[var(--text-muted)] font-semibold">Response</th>
              <th className="text-left py-3 px-4 text-[var(--text-muted)] font-semibold">Time</th>
              <th className="text-left py-3 px-4 text-[var(--text-muted)] font-semibold">Tx Hash</th>
            </tr>
          </thead>
          <tbody>
            {displayLogs.map((log, idx) => (
              <tr
                key={idx}
                className="border-b border-white/10 hover:bg-white/5 transition-colors duration-300"
              >
                <td className="py-3 px-4 text-[var(--text-primary)]">{idx + 1}</td>
                <td className="py-3 px-4 text-[var(--text-primary)] max-w-xs">
                  {truncateText(log.query, 40)}
                </td>
                <td className="py-3 px-4 text-[var(--text-muted)] max-w-sm">
                  {truncateText(log.response || log.aiResponse || '', 60)}
                </td>
                <td className="py-3 px-4 text-[var(--text-muted)]">
                  {getRelativeTime(log.timestamp)}
                </td>
                <td className="py-3 px-4">
                  <a
                    href={explorerUrl(log.txHash)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[var(--accent-blue)] hover:text-[var(--accent-blue)] font-semibold cursor-pointer"
                  >
                    {log.txHash.slice(0, 10)}...
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {hasMore && (
        <button className="w-full py-3 rounded-lg border border-white/10 text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)] transition-all duration-300">
          Load more
        </button>
      )}
    </section>
  )
}
