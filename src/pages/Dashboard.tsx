import { motion } from 'framer-motion';
import { 
  ArrowDownRight, ChevronRight, AlertTriangle, ShoppingBag, Plus, 
  TrendingUp, Target, Zap, DollarSign, Wallet, Calendar, ArrowRight, Trophy
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { expenses, bills, savingsGoals, income } = useData();
  const { user } = useAuth();

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalSavings = savingsGoals.reduce((sum, s) => sum + s.currentAmount, 0);
  const balance = income - totalExpenses;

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
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-[#1A1A1A] mb-2">
            Hello, {user?.name.split(' ')[0]} 👋
          </h2>
          <p className="text-gray-500 font-bold">Here's what's happening with your family finances today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/expenses" className="btn-primary px-6 py-3 rounded-xl flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" />
            Add Transaction
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Balance', value: `₹${balance.toLocaleString()}`, icon: Wallet, color: 'text-primary', bg: 'bg-primary/10' },
          { label: 'Monthly Income', value: `₹${income.toLocaleString()}`, icon: DollarSign, color: 'text-secondary', bg: 'bg-secondary/10' },
          { label: 'Total Expenses', value: `₹${totalExpenses.toLocaleString()}`, icon: ArrowDownRight, color: 'text-red-500', bg: 'bg-red-50' },
          { label: 'Family Savings', value: `₹${totalSavings.toLocaleString()}`, icon: Target, color: 'text-tertiary', bg: 'bg-tertiary/10' },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            variants={item}
            className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-gray-400 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-[#1A1A1A]">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-8 space-y-8">
          {/* Smart Alerts */}
          <motion.div variants={item} className="bg-[#1A1A1A] rounded-[2.5rem] p-8 md:p-10 text-white relative overflow-hidden shadow-2xl shadow-indigo-500/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-primary">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black">Smart Insights</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 group hover:bg-white/10 transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <AlertTriangle className="w-6 h-6 text-yellow-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest bg-yellow-400/20 text-yellow-400 px-2 py-1 rounded-lg">Warning</span>
                  </div>
                  <h4 className="font-bold mb-1">Budget Alert</h4>
                  <p className="text-sm text-gray-400 font-medium">You've spent 85% of your 'Dining Out' budget this week.</p>
                </div>
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 group hover:bg-white/10 transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <TrendingUp className="w-6 h-6 text-secondary" />
                    <span className="text-[10px] font-black uppercase tracking-widest bg-secondary/20 text-secondary px-2 py-1 rounded-lg">Insight</span>
                  </div>
                  <h4 className="font-bold mb-1">Savings Potential</h4>
                  <p className="text-sm text-gray-400 font-medium">Switching to the 'Family' streaming plan could save you ₹450/month.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div variants={item} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-xl font-black text-[#1A1A1A]">Recent Activity</h3>
              <Link to="/expenses" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-gray-50">
              {expenses.length > 0 ? (
                expenses.slice(0, 5).map((expense) => (
                  <div key={expense.id} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-all group">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-all flex-shrink-0">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-black text-[#1A1A1A] truncate">{expense.description}</p>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{expense.category} • {expense.date}</p>
                      </div>
                    </div>
                    <span className="text-sm font-black text-red-500 whitespace-nowrap">-₹{expense.amount.toLocaleString()}</span>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center">
                  <p className="text-gray-400 font-bold">No recent transactions</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Sidebar Cards */}
        <div className="lg:col-span-4 space-y-8">
          {/* Upcoming Bills */}
          <motion.div variants={item} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50">
              <h3 className="text-xl font-black text-[#1A1A1A]">Upcoming Bills</h3>
            </div>
            <div className="p-6 space-y-4">
              {bills.slice(0, 3).map((bill) => (
                <div key={bill.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-primary/20 transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-gray-400 shadow-sm">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-black uppercase text-red-500 bg-red-50 px-2 py-1 rounded-md">Due Tomorrow</span>
                  </div>
                  <p className="text-sm font-bold text-[#1A1A1A] mb-1">{bill.description}</p>
                  <p className="text-lg font-black text-[#1A1A1A]">₹{bill.amount.toLocaleString()}</p>
                </div>
              ))}
              <Link to="/bills" className="w-full btn-secondary py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold mt-4">
                Manage Bills
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </motion.div>

          {/* Family Wellness */}
          <motion.div variants={item} className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-500/20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16" />
            <div className="relative z-10">
              <h3 className="text-xl font-black mb-4">Family Wellness</h3>
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
                  <p className="text-xs font-bold text-white/70 mb-2 uppercase tracking-widest">Financial Health Score</p>
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-3xl font-black">82</span>
                    <span className="text-xs font-bold text-indigo-200">+4.2%</span>
                  </div>
                  <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: '82%' }} />
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-bold">New badge: 'Saver Squad'</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
