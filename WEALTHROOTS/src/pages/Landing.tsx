import { Link } from 'react-router-dom';
import { ArrowRight, Shield, TrendingUp, Users, Zap } from 'lucide-react';
import logo from '../assets/wealthroots-logo-final.jpeg';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="max-w-6xl mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-1">
          <img src={logo} alt="WealthRoots Logo" className="w-10 h-10 object-contain" style={{ backgroundColor: 'transparent', background: 'transparent', border: 'none', boxShadow: 'none' }} />
          <span className="text-2xl font-bold tracking-tighter text-on-surface">WealthRoots</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Features</a>
          <a href="#security" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Security</a>
          <Link to="/login" className="btn-secondary py-2 px-6 text-sm">Login</Link>
          <Link to="/signup" className="btn-primary py-2 px-6 text-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8">
            <Zap className="w-4 h-4" />
            Empowering Family Finances
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-on-surface leading-[0.9] mb-8">
            Your Wealth <span className="text-primary">Works.</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-2xl mx-auto mb-12 leading-relaxed">
            Grow Together. Manage Smarter. The premium financial suite designed for families who want to build a lasting legacy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" className="btn-primary px-10 py-4 text-lg flex items-center gap-3 w-full sm:w-auto">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/login" className="btn-secondary px-10 py-4 text-lg w-full sm:w-auto">
              View Demo
            </Link>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[120px] opacity-50 -z-10"></div>
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[150px] opacity-30 -z-10"></div>
      </section>

      {/* Features Preview */}
      <section id="features" className="py-24 bg-surface-container-lowest border-y border-outline-variant/30">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h2 className="text-4xl font-bold text-on-surface mb-16">Designed for Financial Harmony</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 lg:gap-12">
            <div className="p-8 rounded-3xl bg-background border border-outline-variant/30 text-left">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-4">Smart Tracking</h3>
              <p className="text-on-surface-variant leading-relaxed">Monitor every rupee with real-time categorization and family-wide transparency.</p>
            </div>
            <div className="p-8 rounded-3xl bg-background border border-outline-variant/30 text-left">
              <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-4">Family Goals</h3>
              <p className="text-on-surface-variant leading-relaxed">Save for vacations, education, or a new home together with collaborative goals.</p>
            </div>
            <div className="p-8 rounded-3xl bg-background border border-outline-variant/30 text-left">
              <div className="w-12 h-12 bg-tertiary/10 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-tertiary" />
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-4">Bank-Grade Security</h3>
              <p className="text-on-surface-variant leading-relaxed">Your data is yours alone. We use the highest encryption standards to keep it safe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-gutter text-center text-on-surface-variant text-sm">
        <div className="flex items-center gap-1">
          <img src={logo} alt="Logo" className="w-6 h-6 object-contain" style={{ backgroundColor: 'transparent', background: 'transparent', border: 'none', boxShadow: 'none' }} />
          <span className="font-bold text-on-surface">WealthRoots</span>
        </div>
        <p>© 2026 WealthRoots Financial. All rights reserved.</p>
      </footer>
    </div>
  );
}
