import { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import axios from 'axios'

import Header from './components/Header'
import QueryBox from './components/QueryBox'
import ResponseCard from './components/ResponseCard'
import BlockchainCard from './components/BlockchainCard'
import LogsTable from './components/LogsTable'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'
const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || ''
const ABI = [
  'function storeLog(string memory _query, string memory _response) public',
  'function getLogs() public view returns (tuple(string query, string response, uint256 timestamp, address user)[])',
  'function getLogCount() public view returns (uint256)',
  'function getLogById(uint256 id) public view returns (tuple(string query, string response, uint256 timestamp, address user))'
]

export default function App() {
  const [query, setQuery] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [txHash, setTxHash] = useState('')
  const [logs, setLogs] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [timestamp, setTimestamp] = useState('')

  useEffect(() => {
    if (CONTRACT_ADDRESS) {
      fetchLogs()
    }
  }, [])

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 5000)
      return () => clearTimeout(timer)
    }
  }, [error])

  const handleAsk = async (userQuery) => {
    try {
      setStatus('loading')
      setError('')
      setQuery(userQuery)

      const response = await axios.post(`${BACKEND_URL}/api/ask`, { query: userQuery })
      setAiResponse(response.data.response)
      setStatus('success')

      setTimeout(() => {
        setStatus('idle')
      }, 3000)
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Failed to get response'
      setError(errorMsg)
      setStatus('error')
    }
  }

  const handleSaveToBlockchain = async () => {
    try {
      setStatus('saving')
      setError('')

      if (!window.ethereum) {
        throw new Error('Please install MetaMask')
      }

      if (!CONTRACT_ADDRESS) {
        throw new Error('Contract address not configured')
      }

      // Request accounts
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      const userAddress = accounts[0]

      // Create provider and signer
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()

      // Create contract instance
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)

      // Call storeLog function
      const tx = await contract.storeLog(query, aiResponse)
      const receipt = await tx.wait()

      setTxHash(tx.hash)
      const now = new Date().toISOString()
      setTimestamp(now)

      // Add to logs
      setLogs(prev => [
        ...prev,
        {
          query,
          response: aiResponse,
          aiResponse,
          txHash: tx.hash,
          timestamp: now
        }
      ])

      setStatus('success')

      setTimeout(() => {
        setStatus('idle')
      }, 3000)
    } catch (err) {
      const errorMsg = err.message || 'Failed to save to blockchain'
      setError(errorMsg)
      setStatus('error')
    }
  }

  const fetchLogs = async () => {
    try {
      if (!CONTRACT_ADDRESS) return

      const provider = new ethers.JsonRpcProvider('https://sphinx.shardeum.org')
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider)

      const logsData = await contract.getLogs()

      const formattedLogs = logsData.map((log, idx) => ({
        id: idx,
        query: log.query,
        response: log.response,
        aiResponse: log.response,
        timestamp: new Date(Number(log.timestamp) * 1000).toISOString(),
        txHash: '',
        user: log.user
      }))

      setLogs(formattedLogs)
    } catch (err) {
      console.error('Error fetching logs:', err)
    }
  }

  return (
    <div className="min-h-screen text-[var(--text-primary)]">
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-24 space-y-8">
        {/* Hero Section */}
        <section className="text-center space-y-4 card-enter pt-8">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            AI Support, Cryptographically<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-emerald)]">
              Proven
            </span>
          </h1>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
            Every interaction logged on Shardeum blockchain. No more he-said-she-said.
          </p>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <div className="px-4 py-2 rounded-full bg-[var(--accent-blue)]/10 border border-[var(--accent-blue)]/30 text-sm font-medium text-[var(--accent-blue)]">
              ⚡ &lt; 2s Response
            </div>
            <div className="px-4 py-2 rounded-full bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/30 text-sm font-medium text-[var(--accent-emerald)]">
              🔐 Immutable Proof
            </div>
          </div>
        </section>

        {/* Query Input */}
        <QueryBox onSubmit={handleAsk} loading={status === 'loading'} />

        {/* Error Banner */}
        {error && (
          <div className="glass rounded-lg p-4 border-l-2 border-red-500 bg-red-500/10 flex items-center justify-between card-enter">
            <span className="text-red-400">{error}</span>
            <button
              onClick={() => setError('')}
              className="text-red-400 hover:text-red-300 text-lg"
            >
              ✕
            </button>
          </div>
        )}

        {/* AI Response */}
        {aiResponse && (
          <ResponseCard
            response={aiResponse}
            query={query}
            onSaveToBlockchain={handleSaveToBlockchain}
            saving={status === 'saving'}
          />
        )}

        {/* Blockchain Confirmation */}
        {txHash && (
          <BlockchainCard
            txHash={txHash}
            query={query}
            timestamp={timestamp}
          />
        )}

        {/* Logs Table */}
        <LogsTable logs={logs} loading={false} />
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-[var(--text-muted)] text-sm border-t border-white/10 mt-12">
        <p>Built on Shardeum · Powered by AI · TrustAI 2025</p>
      </footer>
    </div>
  )
}
