import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Calendar, CreditCard, Clock, CheckCircle2, Trash2, Zap, Wallet } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export default function Bills() {
  const { bills, addBill, deleteBill } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBill, setNewBill] = useState({
    description: '',
    amount: '',
    dueDate: new Date().toISOString().split('T')[0],
    category: 'Utilities'
  });

  const totalBills = bills.reduce((sum, b) => sum + b.amount, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBill.description || !newBill.amount) return;

    addBill({
      description: newBill.description,
      amount: parseFloat(newBill.amount),
      dueDate: newBill.dueDate,
      category: newBill.category
    });

    setNewBill({ description: '', amount: '', dueDate: new Date().toISOString().split('T')[0], category: 'Utilities' });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-[#1A1A1A] mb-2">Bills & Subscriptions</h2>
          <p className="text-gray-500 font-bold">Never miss a payment with automated tracking.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary px-6 py-3 rounded-xl flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Bill
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center">
            <Clock className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Upcoming Bills</p>
            <p className="text-2xl font-black text-[#1A1A1A]">₹{totalBills.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
            <Zap className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Active Subscriptions</p>
            <p className="text-2xl font-black text-[#1A1A1A]">{bills.length}</p>
          </div>
        </div>
        <div className="bg-[#1A1A1A] p-8 rounded-[2.5rem] text-white shadow-xl shadow-gray-900/10 flex items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16" />
          <div className="w-14 h-14 bg-white/10 text-primary rounded-2xl flex items-center justify-center relative z-10">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Paid This Month</p>
            <p className="text-2xl font-black">₹4,200</p>
          </div>
        </div>
      </div>

      {/* Bills Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {bills.map((bill) => (
          <motion.div
            key={bill.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-all border border-gray-100">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-[#1A1A1A]">{bill.description}</h3>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-100 px-2 py-1 rounded-md">{bill.category}</span>
                </div>
              </div>
              <button 
                onClick={() => deleteBill(bill.id)}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Amount</p>
                <p className="text-xl font-black text-[#1A1A1A]">₹{bill.amount.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Due Date</p>
                <p className="text-xl font-black text-[#1A1A1A]">{bill.dueDate}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold text-red-500">Payment Pending</span>
              </div>
              <button className="text-xs font-black uppercase tracking-widest text-primary hover:underline">
                Mark as Paid
              </button>
            </div>
          </motion.div>
        ))}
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
              <h3 className="text-2xl font-black text-[#1A1A1A] mb-8">Add Bill</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#1A1A1A] ml-1">Bill Description</label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={newBill.description}
                      onChange={(e) => setNewBill({ ...newBill, description: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium"
                      placeholder="e.g., Electricity Bill"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#1A1A1A] ml-1">Amount (₹)</label>
                    <div className="relative">
                      <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        required
                        value={newBill.amount}
                        onChange={(e) => setNewBill({ ...newBill, amount: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#1A1A1A] ml-1">Due Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="date"
                        required
                        value={newBill.dueDate}
                        onChange={(e) => setNewBill({ ...newBill, dueDate: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#1A1A1A] ml-1">Category</label>
                  <select
                    value={newBill.category}
                    onChange={(e) => setNewBill({ ...newBill, category: e.target.value })}
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-medium appearance-none cursor-pointer"
                  >
                    <option>Utilities</option>
                    <option>Rent</option>
                    <option>Subscription</option>
                    <option>Insurance</option>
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
                    Save Bill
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
