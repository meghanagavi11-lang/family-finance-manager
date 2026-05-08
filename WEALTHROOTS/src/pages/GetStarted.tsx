import { motion, type Variants } from 'framer-motion';
import { 
  Shield, TrendingUp, Users, Zap, ChevronRight, PieChart, 
  Lock, Globe, ArrowRight, ShieldCheck, Fingerprint, EyeOff
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

export default function GetStarted() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-primary/20 scroll-smooth">
      {/* Premium Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Logo size="sm" />
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'About', 'Security'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-bold text-gray-500 hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
            <Link to="/login" className="btn-primary px-6 py-2.5 rounded-xl text-sm">
              Launch App
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 text-center mb-32">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-primary border border-primary/10">
              <SparkleIcon className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Family Finance Manager</span>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex justify-center -mb-2">
              <Logo size="hero" />
            </motion.div>

            <motion.p variants={itemVariants} className="text-xl text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
              The premium command center for family financial intelligence. Track expenses, grow savings, and build your legacy with AI-powered guidance.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/login" className="btn-primary px-10 py-5 rounded-[2rem] text-lg flex items-center gap-2 shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                Get Started
                <ChevronRight className="w-5 h-5" />
              </Link>
              <button 
                onClick={() => scrollToSection('about')}
                className="px-10 py-5 rounded-[2rem] text-lg font-black text-[#1A1A1A] hover:bg-gray-50 transition-all"
              >
                Learn More
              </button>
            </motion.div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-gray-50 py-32 overflow-hidden border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-black tracking-tight text-[#1A1A1A] mb-4">Powerful Features</h2>
              <p className="text-gray-500 font-bold max-w-2xl mx-auto">Everything your family needs to manage wealth like a pro.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Shield, title: 'Ironclad Security', desc: 'Military-grade encryption for all your financial data.' },
                { icon: Zap, title: 'AI Insights', desc: 'Personalized guidance to optimize your family spending.' },
                { icon: Users, title: 'Collaborative', desc: 'Unified dashboard for all members of your household.' },
                { icon: TrendingUp, title: 'Growth Tracking', desc: 'Visualize your path to financial independence.' }
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-black text-[#1A1A1A] mb-3">{feature.title}</h3>
                  <p className="text-sm text-gray-500 font-medium leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Deep Dive Section */}
        <section id="about" className="py-40 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-black tracking-tight text-[#1A1A1A] mb-8 leading-tight">
                Designed for the <br />
                <span className="text-primary">Modern Family.</span>
              </h2>
              <div className="space-y-8">
                {[
                  { icon: PieChart, title: 'Intelligent Budgeting', desc: 'Automatically categorize expenses and detect subscription leaks before they cost you.' },
                  { icon: Lock, title: 'Multi-User Governance', desc: 'Set granular permissions for kids, parents, and partners within one secure account.' },
                  { icon: Globe, title: 'Universal Access', desc: 'Synchronized data across all your devices, available wherever you go.' }
                ].map((item) => (
                  <div key={item.title} className="flex gap-6">
                    <div className="w-12 h-12 bg-white shadow-lg rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-[#1A1A1A] mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/5 rounded-[3rem] -rotate-3 scale-105 blur-2xl" />
              <div className="relative bg-white p-4 rounded-[3rem] border border-gray-100 shadow-2xl overflow-hidden aspect-square flex items-center justify-center">
                <div className="text-center p-12">
                  <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Logo size="lg" />
                  </div>
                  <h3 className="text-3xl font-black text-[#1A1A1A] mb-4">Start Your Legacy</h3>
                  <p className="text-gray-500 font-bold mb-8">Join thousands of families building smarter financial futures together.</p>
                  <Link to="/login" className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest text-sm hover:gap-4 transition-all">
                    Create your family account
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section id="security" className="bg-[#1A1A1A] py-32 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -ml-48 -mt-48" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-primary border border-white/10 mb-6">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-xs font-black uppercase tracking-widest">Enterprise-Grade Security</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Your Privacy, Our Priority</h2>
              <p className="text-gray-400 font-bold max-w-2xl mx-auto">We use advanced encryption and decentralized security patterns to ensure your family's data remains yours alone.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Fingerprint, title: 'Biometric Ready', desc: 'Secure access with FaceID, TouchID, and multi-factor authentication across all devices.' },
                { icon: Lock, title: 'End-to-End Encryption', desc: 'Your financial information is encrypted at rest and in transit using AES-256 protocols.' },
                { icon: EyeOff, title: 'Private Architecture', desc: 'We never sell your data. Our privacy-first model ensures your financial life stays private.' }
              ].map((item) => (
                <div key={item.title} className="bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all group">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-black mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-gray-100 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <Logo size="sm" />
          <p className="text-xs font-bold text-gray-400">© 2026 WealthRoots Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs font-bold text-gray-400 hover:text-[#1A1A1A]">Privacy</a>
            <a href="#" className="text-xs font-bold text-gray-400 hover:text-[#1A1A1A]">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
