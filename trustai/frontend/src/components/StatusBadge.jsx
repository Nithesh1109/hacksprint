export default function StatusBadge({ status }) {
  const getStatusConfig = () => {
    switch (status) {
      case 'loading':
        return {
          dot: '🔄',
          text: 'Processing...',
          color: 'text-[var(--accent-blue)]',
          animate: 'animate-spin'
        }
      case 'success':
        return {
          dot: '✓',
          text: 'Complete',
          color: 'text-[var(--accent-emerald)]',
          animate: 'animate-pulse'
        }
      case 'error':
        return {
          dot: '✕',
          text: 'Failed',
          color: 'text-red-400',
          animate: ''
        }
      case 'idle':
      default:
        return {
          dot: '●',
          text: 'Ready',
          color: 'text-[var(--text-muted)]',
          animate: ''
        }
    }
  }

  const config = getStatusConfig()

  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit ${config.animate}`}>
      <span className={`text-lg ${config.color}`}>{config.dot}</span>
      <span className={`text-sm font-medium ${config.color}`}>{config.text}</span>
    </div>
  )
}
