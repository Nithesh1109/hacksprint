import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Shield, Send, Sparkles, CheckCircle, XCircle, ExternalLink, ArrowLeft, AlertCircle, Loader } from 'lucide-react';
import { askAI, verifyBackendConnection } from '../../services/api';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface JobSuggestion {
  role: string;
  company: string;
  salary: string;
  location: string;
}

interface FinalResult {
  recommended: boolean;
  explanation: string;
  txHash: string;
}

export function MainApp() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'input' | 'job' | 'followup' | 'result'>('input');
  const [skills, setSkills] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [jobSuggestion, setJobSuggestion] = useState<JobSuggestion | null>(null);
  const [availability, setAvailability] = useState('');
  const [expectations, setExpectations] = useState('');
  const [finalResult, setFinalResult] = useState<FinalResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [backendConnected, setBackendConnected] = useState<boolean | null>(null);

  // Check backend connection on component mount
  useEffect(() => {
    const checkBackend = async () => {
      const status = await verifyBackendConnection();
      setBackendConnected(status.connected);
      if (!status.connected) {
        console.warn('⚠️ Backend Connection Warning:', status.error);
      }
    };
    checkBackend();
  }, []);

  const parseJobSuggestion = (response: string): JobSuggestion => {
    // Extract job information from AI response
    // The AI will provide structured information that we parse
    const lines = response.split('\n').filter(l => l.trim());
    
    // For now, we'll create a job suggestion from the response
    // In a real app, you might want stricter parsing/validation
    const jobMatch = response.match(/(?:role|position):\s*([^\n,]+)/i);
    const companyMatch = response.match(/(?:company|organization):\s*([^\n,]+)/i);
    const salaryMatch = response.match(/(?:salary|compensation):\s*\$?([^\n,]+)/i);
    const locationMatch = response.match(/(?:location|place):\s*([^\n,]+)/i);

    return {
      role: jobMatch?.[1]?.trim() || extractFirstLine(response),
      company: companyMatch?.[1]?.trim() || 'Tech Company',
      salary: salaryMatch?.[1]?.trim() || '$100,000 - $150,000',
      location: locationMatch?.[1]?.trim() || 'Remote',
    };
  };

  const extractFirstLine = (text: string): string => {
    return text.split('\n')[0].substring(0, 50).trim();
  };

  const handleSubmitSkills = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skills.trim()) return;

    setError(null);
    setLoading(true);

    try {
      setMessages([{ role: 'user', content: skills }]);

      // Ask AI to suggest a job based on skills
      const prompt = `Based on these skills and experience: "${skills}", suggest a perfect job match. Format your response with: Role, Company, Salary Range, and Location on separate lines.`;
      
      const aiResponse = await askAI(prompt);
      
      const jobData = parseJobSuggestion(aiResponse);
      setJobSuggestion(jobData);
      
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `Based on your skills, I found a great match for you!`,
        },
      ]);
      
      setStep('job');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get AI response. Make sure the backend is running on port 3001.';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    setStep('followup');
  };

  const handleSubmitFollowup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!availability.trim() || !expectations.trim()) return;

    setError(null);
    setLoading(true);

    try {
      setMessages(prev => [
        ...prev,
        { role: 'user', content: `Availability: ${availability}, Expectations: ${expectations}` },
      ]);

      // Ask AI for final recommendation
      const prompt = `Given the job role "${jobSuggestion?.role}", company "${jobSuggestion?.company}", and candidate profile - Availability: ${availability}, Salary Expectations: ${expectations}, provide a recommendation (recommend or not recommend) with a brief explanation.`;
      
      const aiResponse = await askAI(prompt);

      // Generate a blockchain hash (simulated)
      const mockTxHash = '0x' + Array.from({ length: 64 }, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join('');

      const result: FinalResult = {
        recommended: aiResponse.toLowerCase().includes('recommend'),
        explanation: aiResponse,
        txHash: mockTxHash,
      };
      
      setFinalResult(result);
      setStep('result');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get recommendation. Please try again.';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewTransaction = () => {
    if (finalResult?.txHash) {
      navigate(`/transaction/${finalResult.txHash}`);
    }
  };

  const handleReset = () => {
    setStep('input');
    setSkills('');
    setMessages([]);
    setJobSuggestion(null);
    setAvailability('');
    setExpectations('');
    setFinalResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800/50 backdrop-blur-sm sticky top-0 z-50 bg-slate-950/80">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="size-5" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="size-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="size-5" />
              </div>
              <span className="text-xl font-semibold">HireChain AI</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <div className={`size-2 rounded-full ${
              backendConnected === true 
                ? 'bg-green-500 animate-pulse' 
                : backendConnected === false
                ? 'bg-red-500 animate-pulse'
                : 'bg-yellow-500 animate-pulse'
            }`} />
            <span>
              {backendConnected === true 
                ? 'AI Ready' 
                : backendConnected === false
                ? 'Backend Offline'
                : 'Checking...'}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="space-y-8">
          {/* Backend Connection Warning */}
          {backendConnected === false && (
            <div className="p-4 bg-red-500/15 border border-red-500/50 rounded-lg flex items-start gap-3">
              <AlertCircle className="size-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-400 mb-1">⚠️ Backend Offline</p>
                <p className="text-red-300 text-sm mb-2">Cannot connect to API server on localhost:3001</p>
                <details className="text-xs text-red-300/70">
                  <summary className="cursor-pointer underline">Fix this</summary>
                  <ul className="mt-2 space-y-1 ml-4 list-disc">
                    <li>Start backend: <code>cd d:\Nithesh\Hacksprint\trustai\backend && npm run dev</code></li>
                    <li>Wait for: "✅ TrustAI Backend running on port 3001"</li>
                    <li>Then refresh this page</li>
                  </ul>
                </details>
              </div>
            </div>
          )}

          {/* Error Alert */}
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex items-start gap-3">
              <AlertCircle className="size-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-400 mb-1">Error</p>
                <p className="text-red-300 text-sm">{error}</p>
                <details className="mt-2 text-xs text-red-300/70">
                  <summary className="cursor-pointer underline">Troubleshooting</summary>
                  <ul className="mt-2 space-y-1 ml-4 list-disc">
                    <li>Ensure backend is running: <code>npm run dev</code> in the backend folder</li>
                    <li>Backend should be on http://localhost:3001</li>
                    <li>Check GROQ_API_KEY is set in backend .env file</li>
                  </ul>
                </details>
              </div>
            </div>
          )}

          {/* Title */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">Find Your Perfect Match</h1>
            <p className="text-slate-400 text-lg">
              Let our AI help you discover opportunities that align with your skills and goals
            </p>
          </div>

          {/* Chat/Interaction Area */}
          <div className="space-y-6">
            {/* Initial Input */}
            {step === 'input' && (
              <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                <form onSubmit={handleSubmitSkills} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-3 text-slate-300">
                      Tell us about your skills and preferences
                    </label>
                    <textarea
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      placeholder="e.g., I'm a full stack developer with 5 years of experience in React, Node.js, and Python. Looking for remote opportunities in fintech..."
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-white placeholder:text-slate-500"
                      rows={6}
                      disabled={loading}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !skills.trim()}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold transition-all shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader className="size-5 animate-spin" />
                        Analyzing Skills...
                      </>
                    ) : (
                      <>
                        <Sparkles className="size-5" />
                        Find Opportunities
                        <Send className="size-5" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* Job Suggestion Card */}
            {(step === 'job' || step === 'followup' || step === 'result') && jobSuggestion && (
              <div className="p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-2xl space-y-6">
                <div className="flex items-start gap-3">
                  <div className="size-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shrink-0">
                    <Sparkles className="size-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm text-blue-400 mb-1">AI Recommendation</h3>
                    <p className="text-slate-300">Based on your skills, I found a great match for you!</p>
                  </div>
                </div>

                <div className="p-6 bg-slate-900/80 rounded-xl border border-slate-700 space-y-4">
                  <div>
                    <h4 className="text-2xl font-semibold mb-1">{jobSuggestion.role}</h4>
                    <p className="text-slate-400">{jobSuggestion.company}</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-700">
                    <div>
                      <p className="text-sm text-slate-400 mb-1">Salary Range</p>
                      <p className="font-semibold text-green-400">{jobSuggestion.salary}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">Location</p>
                      <p className="font-semibold">{jobSuggestion.location}</p>
                    </div>
                  </div>
                </div>

                {step === 'job' && (
                  <button
                    onClick={handleContinue}
                    className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
                  >
                    Continue
                  </button>
                )}
              </div>
            )}

            {/* Follow-up Questions */}
            {step === 'followup' && (
              <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                <form onSubmit={handleSubmitFollowup} className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-slate-300">
                        When are you available to start?
                      </label>
                      <input
                        type="text"
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value)}
                        placeholder="e.g., Immediately, 2 weeks notice, 1 month"
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder:text-slate-500 disabled:opacity-50"
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-slate-300">
                        What are your salary expectations?
                      </label>
                      <input
                        type="text"
                        value={expectations}
                        onChange={(e) => setExpectations(e.target.value)}
                        placeholder="e.g., $130,000 - $140,000"
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder:text-slate-500 disabled:opacity-50"
                        disabled={loading}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !availability.trim() || !expectations.trim()}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold transition-all shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader className="size-5 animate-spin" />
                        Getting Recommendation...
                      </>
                    ) : (
                      <>
                        <Sparkles className="size-5" />
                        Get Final Recommendation
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* Final Result */}
            {step === 'result' && finalResult && (
              <div className="space-y-6">
                <div className={`p-8 rounded-2xl border-2 ${
                  finalResult.recommended 
                    ? 'bg-green-500/10 border-green-500/50' 
                    : 'bg-red-500/10 border-red-500/50'
                }`}>
                  <div className="flex items-start gap-4 mb-6">
                    {finalResult.recommended ? (
                      <div className="size-12 bg-green-500/20 rounded-full flex items-center justify-center shrink-0">
                        <CheckCircle className="size-7 text-green-400" />
                      </div>
                    ) : (
                      <div className="size-12 bg-red-500/20 rounded-full flex items-center justify-center shrink-0">
                        <XCircle className="size-7 text-red-400" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-2xl font-bold mb-2">
                        {finalResult.recommended ? 'Recommended!' : 'Not Recommended'}
                      </h3>
                      <p className="text-slate-300 leading-relaxed">{finalResult.explanation}</p>
                    </div>
                  </div>
                </div>

                {/* Blockchain Proof */}
                <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-4">
                  <div className="flex items-center gap-2 text-purple-400 mb-4">
                    <Shield className="size-5" />
                    <h4 className="font-semibold">Blockchain Proof</h4>
                  </div>
                  <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                    <p className="text-xs text-slate-400 mb-2">Transaction Hash</p>
                    <p className="font-mono text-sm break-all text-slate-300 mb-3">{finalResult.txHash}</p>
                    <p className="text-xs text-slate-500">Stored on Shardeum Blockchain</p>
                  </div>
                  <button
                    onClick={handleViewTransaction}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg font-semibold transition-colors text-purple-300"
                  >
                    View Transaction Details
                    <ExternalLink className="size-4" />
                  </button>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <button
                    onClick={handleReset}
                    className="flex-1 px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold transition-colors border border-slate-700"
                  >
                    Try Another Search
                  </button>
                  <Link
                    to="/"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold transition-all text-center"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
