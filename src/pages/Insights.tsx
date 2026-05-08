import { motion } from 'framer-motion';
import { 
  BarChart3, TrendingDown, Zap, 
  ArrowUpRight, AlertTriangle, 
  Sparkles, Brain, Lightbulb, ChevronRight, Info
} from 'lucide-react';
import { useData } from '../contexts/DataContext';

export default function Insights() {
  const { expenses, income } = useData();

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const savingsRate = income > 0 ? ((income - totalExpenses) / income) * 100 : 0;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-[#1A1A1A] mb-2">Financial Insights</h2>
          <p className="text-gray-500 font-bold">Deep analysis of your family's financial trajectory.</p>
        </div>
        <div className="bg-primary/10 text-primary px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-black uppercase tracking-widest">
          <Zap className="w-4 h-4" />
          AI Analysis Active
        </div>
      </div>

      {/* High-Level Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={item} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden group">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Savings Rate</p>
          <div className="flex items-end gap-3 mb-4">
            <h3 className="text-3xl font-black text-[#1A1A1A]">{savingsRate.toFixed(1)}%</h3>
            <span className="text-xs font-bold text-green-500 mb-1">+2.4%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${savingsRate}%` }} />
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden group">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Spending Velocity</p>
          <div className="flex items-end gap-3 mb-4">
            <h3 className="text-3xl font-black text-[#1A1A1A]">Normal</h3>
            <TrendingDown className="w-5 h-5 text-green-500 mb-1" />
          </div>
          <p className="text-xs font-bold text-gray-400">8% lower than last month</p>
        </motion.div>

        <motion.div variants={item} className="bg-[#1A1A1A] p-8 rounded-[2.5rem] text-white shadow-xl shadow-gray-900/10 overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16" />
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4 relative z-10">Net Worth Growth</p>
          <div className="flex items-end gap-3 mb-4 relative z-10">
            <h3 className="text-3xl font-black text-white">₹8.4L</h3>
            <ArrowUpRight className="w-5 h-5 text-primary mb-1" />
          </div>
          <p className="text-xs font-bold text-gray-400 relative z-10">Projected 12% annual growth</p>
        </motion.div>

        <motion.div variants={item} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden group">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Financial Wellness</p>
          <div className="flex items-end gap-3 mb-4">
            <h3 className="text-3xl font-black text-[#1A1A1A]">85/100</h3>
            <Sparkles className="w-5 h-5 text-yellow-500 mb-1" />
          </div>
          <p className="text-xs font-bold text-gray-400">Top 5% of similar families</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Collaborative Insights Section */}
        <motion.div variants={item} className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black text-[#1A1A1A]">Spending Breakdown</h3>
              </div>
              <select className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-xs font-bold text-gray-500 appearance-none outline-none focus:ring-2 focus:ring-primary/20">
                <option>Last 30 Days</option>
                <option>Last 90 Days</option>
                <option>Custom Range</option>
              </select>
            </div>
            
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="relative aspect-square max-w-[240px] mx-auto">
                  {/* Simplified Visual Representation of a Pie Chart */}
                  <div className="absolute inset-0 rounded-full border-[20px] border-gray-50" />
                  <div className="absolute inset-0 rounded-full border-[20px] border-primary border-t-transparent border-l-transparent rotate-45" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Total</p>
                    <p className="text-2xl font-black text-[#1A1A1A]">₹{totalExpenses.toLocaleString()}</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {[
                    { category: 'Groceries', amount: '₹12,000', percentage: 40, color: 'bg-primary' },
                    { category: 'Rent', amount: '₹18,000', percentage: 30, color: 'bg-secondary' },
                    { category: 'Utilities', amount: '₹4,500', percentage: 15, color: 'bg-tertiary' },
                    { category: 'Other', amount: '₹3,500', percentage: 15, color: 'bg-gray-400' }
                  ].map((item) => (
                    <div key={item.category} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold text-[#1A1A1A]">{item.category}</span>
                        <span className="text-xs font-black text-gray-400">{item.percentage}%</span>
                      </div>
                      <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-[2.5rem] p-8 md:p-10 text-white overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-primary">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black">AI Recommendations</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 hover:bg-white/10 transition-all cursor-pointer group">
                  <div className="flex items-center gap-3 mb-4">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-lg">High Impact</span>
                  </div>
                  <h4 className="font-bold mb-2">Optimize Utilities</h4>
                  <p className="text-sm text-gray-400 font-medium leading-relaxed mb-4">Switching to time-of-use billing could save your family ₹1,200 monthly.</p>
                  <button className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1">
                    Apply Now
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 hover:bg-white/10 transition-all cursor-pointer group">
                  <div className="flex items-center gap-3 mb-4">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-red-400 bg-red-400/10 px-2 py-1 rounded-lg">Subscription</span>
                  </div>
                  <h4 className="font-bold mb-2">Unused Netflix Plan</h4>
                  <p className="text-sm text-gray-400 font-medium leading-relaxed mb-4">You have two Netflix family accounts. Consolidating will save ₹649/month.</p>
                  <button className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1">
                    Review Bills
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Predictive Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <motion.div variants={item} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden p-8">
            <h3 className="text-xl font-black text-[#1A1A1A] mb-8">Monthly Prediction</h3>
            <div className="space-y-8">
              <div className="relative pl-6 border-l-2 border-gray-100">
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-sm" />
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Current Spending</p>
                <p className="text-xl font-black text-[#1A1A1A]">₹{totalExpenses.toLocaleString()}</p>
              </div>
              <div className="relative pl-6 border-l-2 border-gray-100">
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-secondary rounded-full border-4 border-white shadow-sm" />
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Projected Total</p>
                <p className="text-xl font-black text-[#1A1A1A]">₹{(totalExpenses * 1.2).toLocaleString()}</p>
                <p className="text-[10px] font-bold text-gray-400 mt-1">Based on historical patterns</p>
              </div>
              <div className="relative pl-6 border-l-2 border-gray-100 opacity-40">
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gray-200 rounded-full border-4 border-white shadow-sm" />
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Last Month</p>
                <p className="text-xl font-black text-[#1A1A1A]">₹42,500</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={item} className="bg-gradient-to-br from-primary to-primary-700 rounded-[2.5rem] p-8 text-white shadow-xl shadow-primary/20 overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16 transition-transform group-hover:scale-110" />
            <div className="relative z-10">
              <Info className="w-8 h-8 mb-6 text-white/50" />
              <h3 className="text-xl font-black mb-2">Net Worth Target</h3>
              <p className="text-sm font-bold text-white/70 mb-8">You are ₹1.2L away from your year-end net worth goal. Keep going!</p>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center font-black text-[10px]">
                      {i + 1}
                    </div>
                  ))}
                </div>
                <span className="text-xs font-black uppercase tracking-widest">3 Goals Active</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
