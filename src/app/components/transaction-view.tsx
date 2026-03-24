import { Link, useParams } from 'react-router';
import { Shield, ArrowLeft, ExternalLink, CheckCircle, Clock, Hash } from 'lucide-react';

export function TransactionView() {
  const { hash } = useParams<{ hash: string }>();

  // Mock transaction data
  const transaction = {
    hash: hash || '',
    timestamp: new Date().toISOString(),
    block: Math.floor(Math.random() * 1000000) + 5000000,
    status: 'Confirmed',
    query: 'Senior Full Stack Developer with 5 years of experience in React, Node.js, and Python',
    aiResponse: {
      role: 'Senior Full Stack Developer',
      company: 'TechCorp Inc.',
      salary: '$120,000 - $150,000',
      location: 'Remote / San Francisco',
    },
    recommendation: 'Recommended',
    gasUsed: '0.00234 SHM',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800/50 backdrop-blur-sm sticky top-0 z-50 bg-slate-950/80">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/app" className="text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="size-5" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="size-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="size-5" />
              </div>
              <span className="text-xl font-semibold">HireChain AI</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="space-y-8">
          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold">Transaction Details</h1>
            <p className="text-slate-400 text-lg">
              Verified on Shardeum Blockchain
            </p>
          </div>

          {/* Transaction Hash */}
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-4">
            <div className="flex items-center gap-2 text-purple-400 mb-4">
              <Hash className="size-5" />
              <h3 className="font-semibold">Transaction Hash</h3>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="font-mono text-sm break-all text-slate-300">{transaction.hash}</p>
            </div>
          </div>

          {/* Status and Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="size-5 text-green-400" />
                <h4 className="font-semibold text-slate-300">Status</h4>
              </div>
              <p className="text-2xl font-bold text-green-400">{transaction.status}</p>
            </div>

            <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="size-5 text-blue-400" />
                <h4 className="font-semibold text-slate-300">Timestamp</h4>
              </div>
              <p className="text-lg text-slate-300">
                {new Date(transaction.timestamp).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Transaction Details */}
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-6">
            <h3 className="text-2xl font-bold">Transaction Data</h3>

            <div className="space-y-6">
              {/* User Query */}
              <div>
                <h4 className="text-sm font-semibold text-slate-400 mb-2">User Query</h4>
                <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                  <p className="text-slate-300">{transaction.query}</p>
                </div>
              </div>

              {/* AI Response */}
              <div>
                <h4 className="text-sm font-semibold text-slate-400 mb-2">AI Response</h4>
                <div className="p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-lg">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-slate-400">Role</p>
                      <p className="text-lg font-semibold">{transaction.aiResponse.role}</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-400">Company</p>
                        <p className="font-medium">{transaction.aiResponse.company}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Location</p>
                        <p className="font-medium">{transaction.aiResponse.location}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Salary Range</p>
                      <p className="font-semibold text-green-400">{transaction.aiResponse.salary}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendation */}
              <div>
                <h4 className="text-sm font-semibold text-slate-400 mb-2">Final Recommendation</h4>
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <p className="text-lg font-semibold text-green-400">{transaction.recommendation}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Blockchain Info */}
          <div className="p-8 bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-2xl space-y-4">
            <div className="flex items-center gap-2 text-purple-400 mb-4">
              <Shield className="size-6" />
              <h3 className="text-xl font-bold">Blockchain Information</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-400 mb-1">Block Number</p>
                <p className="text-xl font-semibold">{transaction.block.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Gas Used</p>
                <p className="text-xl font-semibold">{transaction.gasUsed}</p>
              </div>
            </div>
            <div className="pt-4 border-t border-purple-500/20">
              <p className="text-sm text-slate-400 mb-2">Network</p>
              <p className="font-semibold">Shardeum Mainnet</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/app"
              className="flex-1 px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold transition-colors border border-slate-700 text-center"
            >
              Back to App
            </Link>
            <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg font-semibold transition-colors text-purple-300">
              View on Explorer
              <ExternalLink className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
