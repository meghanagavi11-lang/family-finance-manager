import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Target, TrendingUp, PiggyBank, Wallet, Trash2, Star } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export default function Savings() {
  const { savingsGoals, addSavingsGoal, deleteSavingsGoal } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newGoal, setNewGoal] = useState({
    description: '',
    targetAmount: '',
    currentAmount: '',
    deadline: new Date().toISOString().split('T')[0]
  });

  const totalSavings = savingsGoals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = savingsGoals.reduce((sum, g) => sum + g.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalSavings / totalTarget) * 100 : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.description || !newGoal.targetAmount || !newGoal.currentAmount) return;

    addSavingsGoal({
      description: newGoal.description,
      targetAmount: parseFloat(newGoal.targetAmount),
      currentAmount: parseFloat(newGoal.currentAmount),
      deadline: newGoal.deadline
    });

    setNewGoal({ 
      description: '', 
      targetAmount: '', 
      currentAmount: '', 
      deadline: new Date().toISOString().split('T')[0] 
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-[#1A1A1A] mb-2">Savings Goals</h2>
          <p className="text-gray-500 font-bold">Dream big and save together for a brighter future.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary px-6 py-3 rounded-xl flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" />
          Create Goal
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
            <PiggyBank className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Total Savings</p>
            <p className="text-2xl font-black text-[#1A1A1A]">₹{totalSavings.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center">
            <Target className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Average Progress</p>
            <p className="text-2xl font-black text-[#1A1A1A]">{overallProgress.toFixed(1)}%</p>
          </div>
        </div>
        <div className="bg-[#1A1A1A] p-8 rounded-[2.5rem] text-white shadow-xl shadow-gray-900/10 flex items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16" />
          <div className="w-14 h-14 bg-white/10 text-primary rounded-2xl flex items-center justify-center relative z-10">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Growth Streak</p>
            <p className="text-2xl font-black">12 Weeks</p>
          </div>
        </div>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {savingsGoals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-all border border-gray-100">
                    <Target className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[#1A1A1A]">{goal.description}</h3>
                    <p className="text-xs font-bold text-gray-400">Deadline: {goal.deadline}</p>
                  </div>
                </div>
                <button 
                  onClick={() => deleteSavingsGoal(goal.id)}
                  className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Current Progress</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-[#1A1A1A]">₹{goal.currentAmount.toLocaleString()}</span>
                      <span className="text-sm font-bold text-gray-400">of ₹{goal.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xl font-black ${progress >= 100 ? 'text-green-500' : 'text-primary'}`}>
                      {progress.toFixed(0)}%
                    </span>
                  </div>
                </div>

                <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden p-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(progress, 100)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${progress >= 100 ? 'bg-green-500 shadow-lg shadow-green-500/20' : 'bg-primary shadow-lg shadow-primary/20'}`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-xs font-bold text-gray-600">Premium Goal</span>
                  </div>
                  <button className="flex items-center justify-center gap-2 p-4 bg-primary/5 text-primary rounded-2xl hover:bg-primary/10 transition-all text-xs font-black uppercase tracking-widest">
                    Add Funds
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="fixed inset-0 bg-[#1A1A1A]/60 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-[2.5rem] p-10 z-[101] shadow-2xl border border-gray-100"
            >
              <h3 className="text-2xl font-black text-[#1A1A1A] mb-8">New Savings Goal</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#1A1A1A] ml-1">Goal Description</label>
                  <div className="relative">
                    <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={newGoal.description}
                      onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium"
                      placeholder="e.g., Summer Vacation"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#1A1A1A] ml-1">Target Amount (₹)</label>
                    <div className="relative">
                      <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        required
                        value={newGoal.targetAmount}
                        onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#1A1A1A] ml-1">Initial Amount (₹)</label>
                    <div className="relative">
                      <PiggyBank className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        required
                        value={newGoal.currentAmount}
                        onChange={(e) => setNewGoal({ ...newGoal, currentAmount: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#1A1A1A] ml-1">Target Date</label>
                  <input
                    type="date"
                    required
                    value={newGoal.deadline}
                    onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-4 px-6 rounded-2xl bg-gray-50 text-gray-500 font-bold hover:bg-gray-100 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-2 btn-primary py-4 px-10 rounded-2xl font-bold shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]"
                  >
                    Start Saving
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
