import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, UserPlus, Star, Mail, Trash2, ShieldCheck, Award } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export default function Family() {
  const { familyMembers, addFamilyMember, deleteFamilyMember } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    role: 'Member'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name || !newMember.email) return;

    addFamilyMember({
      name: newMember.name,
      email: newMember.email,
      role: newMember.role
    });

    setNewMember({ name: '', email: '', role: 'Member' });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-[#1A1A1A] mb-2">Family Hub</h2>
          <p className="text-gray-500 font-bold">Collaborate and grow your wealth together.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary px-6 py-3 rounded-xl flex items-center gap-2 text-sm"
        >
          <UserPlus className="w-4 h-4" />
          Add Member
        </button>
      </div>

      {/* Family Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Total Members</p>
            <p className="text-2xl font-black text-[#1A1A1A]">{familyMembers.length}</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Admins</p>
            <p className="text-2xl font-black text-[#1A1A1A]">
              {familyMembers.filter(m => m.role === 'Admin' || m.role === 'Parent').length}
            </p>
          </div>
        </div>
        <div className="bg-[#1A1A1A] p-8 rounded-[2.5rem] text-white shadow-xl shadow-gray-900/10 flex items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16" />
          <div className="w-14 h-14 bg-white/10 text-primary rounded-2xl flex items-center justify-center relative z-10">
            <Award className="w-8 h-8" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Shared Goals</p>
            <p className="text-2xl font-black">4 Active</p>
          </div>
        </div>
      </div>

      {/* Family Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {familyMembers.map((member) => (
          <motion.div
            key={member.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-16 h-16 bg-gray-50 rounded-[1.5rem] flex items-center justify-center text-2xl font-black text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-all border border-gray-100">
                {member.initial}
              </div>
              <button 
                onClick={() => deleteFamilyMember(member.id)}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-black text-[#1A1A1A] mb-1">{member.name}</h3>
              <div className="flex items-center gap-2">
                <Mail className="w-3 h-3 text-gray-400" />
                <p className="text-xs font-bold text-gray-400">{member.email}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center px-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">XP Progress</span>
                <span className="text-xs font-black text-primary">{member.xp.toLocaleString()} XP</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${(member.xp % 1000) / 10}%` }} />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  member.role === 'Admin' || member.role === 'Parent'
                    ? 'bg-primary/10 text-primary' 
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  {member.role}
                </span>
                <span className="px-3 py-1 bg-yellow-400/10 text-yellow-600 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  Elite
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Member Modal */}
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
              <h3 className="text-2xl font-black text-[#1A1A1A] mb-8">Add Family Member</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#1A1A1A] ml-1">Full Name</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={newMember.name}
                      onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium"
                      placeholder="e.g., Maya Thompson"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#1A1A1A] ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={newMember.email}
                      onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium"
                      placeholder="maya@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#1A1A1A] ml-1">Family Role</label>
                  <select
                    value={newMember.role}
                    onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium appearance-none cursor-pointer"
                  >
                    <option>Member</option>
                    <option>Parent</option>
                    <option>Child</option>
                    <option>Other</option>
                  </select>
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
                    Invite Member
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
