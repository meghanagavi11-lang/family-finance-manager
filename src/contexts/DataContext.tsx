import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Expense {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
}

export interface Bill {
  id: string;
  description: string;
  amount: number;
  dueDate: string;
  category: string;
}

export interface SavingsGoal {
  id: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  email: string;
  role: string;
  initial: string;
  xp: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string; // Icon name for lucide
  bg: string;
  iconColor: string;
  level?: string;
  description: string;
  check: (data: { expenses: Expense[], savings: SavingsGoal[], family: FamilyMember[], bills: Bill[] }) => { earned: boolean; progress?: number };
}

export const APP_BADGES: Badge[] = [
  { 
    id: 'Budget Boss', 
    name: 'Budget Boss', 
    icon: 'CheckCircle', 
    bg: 'bg-primary/10', 
    iconColor: 'text-primary', 
    level: 'LVL 3',
    description: 'Track at least 10 expenses.',
    check: ({ expenses }) => ({ 
      earned: expenses.length >= 10,
      progress: Math.min(100, (expenses.length / 10) * 100)
    })
  },
  { 
    id: 'Super Saver', 
    name: 'Super Saver', 
    icon: 'Star', 
    bg: 'bg-secondary/10', 
    iconColor: 'text-secondary',
    description: 'Reach 50% of any savings goal.',
    check: ({ savings }) => ({ 
      earned: savings.some(g => (g.currentAmount / g.targetAmount) >= 0.5),
      progress: Math.min(100, Math.max(0, ...savings.map(g => (g.currentAmount / g.targetAmount) * 200))) // Simple progress logic
    })
  },
  { 
    id: 'Seed Planter', 
    name: 'Seed Planter', 
    icon: 'Leaf', 
    bg: 'bg-primary/5', 
    iconColor: 'text-primary',
    description: 'Start your first savings goal.',
    check: ({ savings }) => ({ 
      earned: savings.length > 0,
      progress: savings.length > 0 ? 100 : 0
    })
  },
  { 
    id: 'Family Hero', 
    name: 'Family Hero', 
    icon: 'Users', 
    bg: 'bg-tertiary/10', 
    iconColor: 'text-tertiary',
    description: 'Add at least 2 family members.',
    check: ({ family }) => ({ 
      earned: family.length >= 2,
      progress: Math.min(100, (family.length / 2) * 100)
    })
  },
  { 
    id: 'Bill Slayer', 
    name: 'Bill Slayer', 
    icon: 'Zap', 
    bg: 'bg-primary/10', 
    iconColor: 'text-primary',
    description: 'Add at least 3 bills.',
    check: ({ bills }) => ({ 
      earned: bills.length >= 3,
      progress: Math.min(100, (bills.length / 3) * 100)
    })
  },
  { 
    id: 'Financial Guru', 
    name: 'Financial Guru', 
    icon: 'Brain', 
    bg: 'bg-surface-container', 
    iconColor: 'text-on-surface-variant',
    description: 'Reach 1000 XP.',
    check: ({ family }) => {
      const totalXP = family.reduce((sum, m) => sum + m.xp, 0);
      return {
        earned: totalXP >= 1000,
        progress: Math.min(100, (totalXP / 1000) * 100)
      };
    }
  },
];

interface DataContextType {
  expenses: Expense[];
  bills: Bill[];
  savingsGoals: SavingsGoal[];
  familyMembers: FamilyMember[];
  income: number;
  xp: number;
  streak: number;
  earnedBadges: string[];
  badgeProgress: Record<string, number>;
  setIncome: (amount: number) => void;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  addBill: (bill: Omit<Bill, 'id'>) => void;
  deleteBill: (id: string) => void;
  addSavingsGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  updateSavingsGoal: (id: string, amount: number) => void;
  deleteSavingsGoal: (id: string) => void;
  addFamilyMember: (member: Omit<FamilyMember, 'id' | 'initial' | 'xp'>) => void;
  deleteFamilyMember: (id: string) => void;
  clearAllData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('wr_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [bills, setBills] = useState<Bill[]>(() => {
    const saved = localStorage.getItem('wr_bills');
    return saved ? JSON.parse(saved) : [];
  });

  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(() => {
    const saved = localStorage.getItem('wr_savings');
    return saved ? JSON.parse(saved) : [];
  });

  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem('wr_xp');
    return saved ? JSON.parse(saved) : 0;
  });

  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem('wr_streak');
    return saved ? JSON.parse(saved) : 0;
  });

  const [earnedBadges, setEarnedBadges] = useState<string[]>(() => {
    const saved = localStorage.getItem('wr_badges');
    return saved ? JSON.parse(saved) : [];
  });

  const [badgeProgress, setBadgeProgress] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('wr_badge_progress');
    return saved ? JSON.parse(saved) : {};
  });

  const [income, setIncomeState] = useState<number>(() => {
    const saved = localStorage.getItem('wr_income');
    return saved ? JSON.parse(saved) : 50000; // Default placeholder income
  });

  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(() => {
    const saved = localStorage.getItem('wr_family');
    return saved ? JSON.parse(saved) : [];
  });

  // Persistence
  useEffect(() => localStorage.setItem('wr_expenses', JSON.stringify(expenses)), [expenses]);
  useEffect(() => localStorage.setItem('wr_bills', JSON.stringify(bills)), [bills]);
  useEffect(() => localStorage.setItem('wr_savings', JSON.stringify(savingsGoals)), [savingsGoals]);
  useEffect(() => localStorage.setItem('wr_family', JSON.stringify(familyMembers)), [familyMembers]);
  useEffect(() => localStorage.setItem('wr_xp', JSON.stringify(xp)), [xp]);
  useEffect(() => localStorage.setItem('wr_streak', JSON.stringify(streak)), [streak]);
  useEffect(() => localStorage.setItem('wr_badges', JSON.stringify(earnedBadges)), [earnedBadges]);
  useEffect(() => localStorage.setItem('wr_badge_progress', JSON.stringify(badgeProgress)), [badgeProgress]);
  useEffect(() => localStorage.setItem('wr_income', JSON.stringify(income)), [income]);

  const setIncome = (amount: number) => {
    setIncomeState(amount);
  };

  const addXP = (amount: number) => {
    setXp(prev => prev + amount);
    // Simple streak logic: if an action is performed, ensure streak is at least 1
    if (streak === 0) setStreak(1);
  };

  const checkBadges = (currentExpenses: Expense[], currentSavings: SavingsGoal[], currentFamily: FamilyMember[], currentBills: Bill[]) => {
    const newEarned = [...earnedBadges];
    const newProgress = { ...badgeProgress };
    let changed = false;

    APP_BADGES.forEach(badge => {
      const result = badge.check({ expenses: currentExpenses, savings: currentSavings, family: currentFamily, bills: currentBills });
      if (result.earned && !newEarned.includes(badge.id)) {
        newEarned.push(badge.id);
        changed = true;
      }
      if (result.progress !== undefined && newProgress[badge.id] !== result.progress) {
        newProgress[badge.id] = result.progress;
        changed = true;
      }
    });

    if (changed) {
      setEarnedBadges(newEarned);
      setBadgeProgress(newProgress);
    }
  };

  const addExpense = (data: Omit<Expense, 'id'>) => {
    const newExpense = { ...data, id: Math.random().toString(36).substr(2, 9) };
    const updated = [newExpense, ...expenses];
    setExpenses(updated);
    addXP(10);
    checkBadges(updated, savingsGoals, familyMembers, bills);
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const addBill = (data: Omit<Bill, 'id'>) => {
    const newBill = { ...data, id: Math.random().toString(36).substr(2, 9) };
    const updated = [newBill, ...bills];
    setBills(updated);
    addXP(15);
    checkBadges(expenses, savingsGoals, familyMembers, updated);
  };

  const deleteBill = (id: string) => {
    setBills(bills.filter(b => b.id !== id));
  };

  const addSavingsGoal = (data: Omit<SavingsGoal, 'id'>) => {
    const newGoal = { ...data, id: Math.random().toString(36).substr(2, 9) };
    const updated = [...savingsGoals, newGoal];
    setSavingsGoals(updated);
    addXP(20);
    checkBadges(expenses, updated, familyMembers, bills);
  };

  const updateSavingsGoal = (id: string, amount: number) => {
    const updated = savingsGoals.map(g => 
      g.id === id ? { ...g, currentAmount: g.currentAmount + amount } : g
    );
    setSavingsGoals(updated);
    addXP(5);
    checkBadges(expenses, updated, familyMembers, bills);
  };

  const deleteSavingsGoal = (id: string) => {
    setSavingsGoals(savingsGoals.filter(g => g.id !== id));
  };

  const addFamilyMember = (data: Omit<FamilyMember, 'id' | 'initial' | 'xp'>) => {
    const newMember = { 
      ...data, 
      id: Math.random().toString(36).substr(2, 9),
      initial: data.name.charAt(0).toUpperCase(),
      xp: Math.floor(Math.random() * 1000) // Give new members some starting XP for flavor
    };
    const updated = [...familyMembers, newMember];
    setFamilyMembers(updated);
    checkBadges(expenses, savingsGoals, updated, bills);
  };

  const deleteFamilyMember = (id: string) => {
    setFamilyMembers(familyMembers.filter(m => m.id !== id));
  };

  const clearAllData = () => {
    setExpenses([]);
    setBills([]);
    setSavingsGoals([]);
    setFamilyMembers([]);
    setXp(0);
    setStreak(0);
    setEarnedBadges([]);
    setBadgeProgress({});
    setIncomeState(50000);
  };

  return (
    <DataContext.Provider value={{
      expenses, bills, savingsGoals, familyMembers,
      xp, streak, earnedBadges, badgeProgress, income,
      setIncome,
      addExpense, deleteExpense,
      addBill, deleteBill,
      addSavingsGoal, updateSavingsGoal, deleteSavingsGoal,
      addFamilyMember, deleteFamilyMember,
      clearAllData
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
