import { useState, useEffect } from 'react'

export default function Header() {
  const [walletAddress, setWalletAddress] = useState('')
  const [isConnecting, setIsConnecting] = useState(false)

  useEffect(() => {
    checkWalletConnection()
  }, [])

  const checkWalletConnection = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' })
        if (accounts.length > 0) {
          setWalletAddress(accounts[0])
        }
      } catch (err) {
        console.error('Error checking wallet:', err)
      }
    }
  }

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask to continue')
      return
    }

    try {
      setIsConnecting(true)
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      setWalletAddress(accounts[0])
    } catch (err) {
      console.error('Error connecting wallet:', err)
      alert('Failed to connect wallet')
    } finally {
      setIsConnecting(false)
    }
  }

  const truncateAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          <h1 className="text-xl font-bold text-[var(--accent-blue)] font-grotesk">TrustAI</h1>
        </div>

        {/* Tagline */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <p className="text-sm text-[var(--text-muted)] text-center">
            AI Support · Blockchain Verified
          </p>
        </div>

        {/* Wallet Connection */}
        <button
          onClick={connectWallet}
          disabled={isConnecting}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            walletAddress
              ? 'bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.3)] text-[var(--accent-emerald)]'
              : 'bg-[rgba(99,102,241,0.1)] border border-[rgba(99,102,241,0.3)] text-[var(--accent-blue)] hover:bg-[rgba(99,102,241,0.15)]'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isConnecting ? 'Connecting...' : walletAddress ? truncateAddress(walletAddress) : 'Connect Wallet'}
        </button>
      </div>
    </header>
  )
}
