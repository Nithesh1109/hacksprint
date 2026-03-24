import { Link } from 'react-router';
import { Shield, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Shield className="size-5" />
            </div>
            <span className="text-xl font-semibold">HireChain AI</span>
          </div>
          <Link
            to="/app"
            className="px-4 py-2 bg-slate-800/50 hover:bg-slate-800 rounded-lg transition-colors"
          >
            Try Demo
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-400">
              <Sparkles className="size-4" />
              <span>Powered by AI & Blockchain</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Transparent AI Hiring with{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Blockchain Proof
              </span>
            </h1>
            
            <p className="text-xl text-slate-400 leading-relaxed">
              An intelligent hiring assistant that matches candidates with opportunities while ensuring complete transparency through blockchain verification on Shardeum.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/app"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold transition-all shadow-lg shadow-blue-500/25"
              >
                Try Demo
                <ArrowRight className="size-5" />
              </Link>
              <button className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 rounded-lg font-semibold transition-colors border border-slate-700">
                Learn More
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl rounded-full" />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1526378800651-c32d170fe6f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYmxvY2tjaGFpbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0MzM2NzgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="AI and Blockchain Technology"
              className="relative rounded-2xl shadow-2xl border border-slate-800"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why HireChain AI?</h2>
          <p className="text-xl text-slate-400">Trust, transparency, and intelligence in one platform</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-blue-500/50 transition-colors group">
            <div className="size-12 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Sparkles className="size-6 text-blue-400" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">AI-Based Evaluation</h3>
            <p className="text-slate-400 leading-relaxed">
              Our advanced AI analyzes your skills, experience, and preferences to match you with the perfect opportunities in seconds.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-purple-500/50 transition-colors group">
            <div className="size-12 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield className="size-6 text-purple-400" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Blockchain Transparency</h3>
            <p className="text-slate-400 leading-relaxed">
              Every decision is recorded on the Shardeum blockchain, providing immutable proof and complete transparency for all parties.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-green-500/50 transition-colors group">
            <div className="size-12 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="size-6 text-green-400" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Trust & Verification</h3>
            <p className="text-slate-400 leading-relaxed">
              Build trust with verifiable hiring decisions. Every recommendation can be independently verified on the blockchain.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1764204295508-37d89e699266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwYWJzdHJhY3QlMjBncmFkaWVudHxlbnwxfHx8fDE3NzQzMzY3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-10" />
          <div className="relative px-12 py-20 text-center border border-slate-800">
            <h2 className="text-4xl font-bold mb-6">Ready to experience the future of hiring?</h2>
            <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Join thousands of job seekers and startups using HireChain AI for transparent, AI-powered hiring decisions.
            </p>
            <Link
              to="/app"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold transition-all shadow-lg shadow-blue-500/25"
            >
              Get Started Now
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 mt-20">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="size-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Shield className="size-5" />
                </div>
                <span className="text-xl font-semibold">HireChain AI</span>
              </div>
              <p className="text-slate-400 text-sm">
                Transparent AI hiring powered by blockchain technology.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Demo</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800/50 text-center text-slate-400 text-sm">
            <p>&copy; 2026 HireChain AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
