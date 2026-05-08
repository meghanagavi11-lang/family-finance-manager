import { motion } from 'framer-motion';
import { Trophy, Medal, Star, Target, TrendingUp, Crown, Zap, ChevronRight, Award } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export default function Leaderboard() {
  const { familyMembers, xp } = useData();

  // Sort family members by XP
  const sortedMembers = [...familyMembers].sort((a, b) => b.xp - a.xp);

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
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-[#1A1A1A] mb-2">Family Leaderboard</h2>
          <p className="text-gray-500 font-bold">Friendly competition to drive better financial habits.</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-yellow-400/10 rounded-xl flex items-center justify-center text-yellow-500">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-none mb-1">Season Rank</p>
            <p className="text-lg font-black text-[#1A1A1A]">#1 In Household</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Leaderboard Table */}
        <motion.div variants={item} className="lg:col-span-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-white sticky top-0 z-10">
            <h3 className="text-xl font-black text-[#1A1A1A]">Household Rankings</h3>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Live Updates</span>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest">Rank</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest">Family Member</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest">Score (XP)</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest">Badges</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {sortedMembers.map((member, index) => (
                  <tr key={member.id} className="group hover:bg-gray-50 transition-all cursor-pointer">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        {index === 0 ? (
                          <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center text-white shadow-lg shadow-yellow-400/20">
                            <Crown className="w-5 h-5" />
                          </div>
                        ) : index === 1 ? (
                          <div className="w-8 h-8 bg-slate-300 rounded-lg flex items-center justify-center text-white shadow-lg shadow-slate-300/20">
                            <Medal className="w-5 h-5" />
                          </div>
                        ) : index === 2 ? (
                          <div className="w-8 h-8 bg-orange-400 rounded-lg flex items-center justify-center text-white shadow-lg shadow-orange-400/20">
                            <Award className="w-5 h-5" />
                          </div>
                        ) : (
                          <span className="text-lg font-black text-gray-300 ml-2">{index + 1}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center font-black text-gray-400 border border-gray-100 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                          {member.initial}
                        </div>
                        <div>
                          <p className="text-sm font-black text-[#1A1A1A]">{member.name}</p>
                          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{member.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="text-lg font-black text-[#1A1A1A]">{member.xp.toLocaleString()}</span>
                        <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${(member.xp % 1000) / 10}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((_, i) => (
                          <div key={i} className="w-8 h-8 rounded-full bg-white border-2 border-white shadow-sm flex items-center justify-center text-primary-600 bg-primary/10">
                            <Star className="w-4 h-4 fill-current" />
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Sidebar Cards */}
        <div className="lg:col-span-4 space-y-8">
          {/* Reward Points Card */}
          <motion.div variants={item} className="bg-[#1A1A1A] rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-gray-900/10">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-primary">
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h3 className="text-xl font-black">Family Rewards</h3>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Points to Redeem</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total XP</p>
                  <p className="text-2xl font-black">{xp.toLocaleString()}</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Redeemable</p>
                  <p className="text-2xl font-black">2,450</p>
                </div>
              </div>

              <button className="w-full btn-primary py-4 rounded-2xl flex items-center justify-center gap-2 font-black text-sm">
                Redeem Rewards
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Active Packages/Challenges */}
          <motion.div variants={item} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-xl font-black text-[#1A1A1A]">Family Stats</h3>
              <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400">
                <Zap className="w-4 h-4" />
              </div>
            </div>
            <div className="p-8 space-y-6">
              {[
                { label: 'Weekly Savings', value: '₹12,450', trend: '+12%', color: 'text-green-500' },
                { label: 'Total Tasks', value: '48 Done', trend: '8 Pending', color: 'text-primary' },
                { label: 'Family Goals', value: '3 Active', trend: '1 Met', color: 'text-tertiary' }
              ].map((stat) => (
                <div key={stat.label} className="group">
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                    <span className={`text-[10px] font-black ${stat.color}`}>{stat.trend}</span>
                  </div>
                  <p className="text-2xl font-black text-[#1A1A1A] group-hover:text-primary transition-colors">{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Active Packages */}
          <motion.div variants={item} className="bg-secondary-50 border border-secondary-100 rounded-[2.5rem] p-8 overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <Award className="w-24 h-24 text-secondary-900" />
            </div>
            <div className="relative z-10">
              <h3 className="text-lg font-black text-secondary-900 mb-2">Active Packages</h3>
              <p className="text-sm font-bold text-secondary-700/70 mb-6">You have 2 active financial multipliers boosting your XP gain.</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-secondary-200/50">
                  <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-black text-secondary-900">Savings Booster 2x</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-secondary-200/50">
                  <div className="w-8 h-8 rounded-lg bg-primary-100 text-primary flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-black text-secondary-900">Goal Streak 1.5x</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
