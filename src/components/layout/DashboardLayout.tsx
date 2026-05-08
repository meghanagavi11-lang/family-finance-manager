import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  Home, CreditCard, CalendarDays, Users, BarChart3, Bot, Trophy, 
  LogOut, Bell, Search, Settings, User, ChevronDown, Menu
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../Logo';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { icon: Home, label: 'Overview', path: '/dashboard' },
    { icon: CreditCard, label: 'Expenses', path: '/expenses' },
    { icon: CalendarDays, label: 'Bills', path: '/bills' },
    { icon: BarChart3, label: 'Savings', path: '/savings' },
    { icon: Users, label: 'Family Hub', path: '/family' },
    { icon: BarChart3, label: 'Insights', path: '/insights' },
    { icon: Bot, label: 'AI Assistant', path: '/ai-assistant' },
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FE] flex text-[#1A1A1A]">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-80' : 'w-24'
        } bg-white border-r border-gray-100 transition-all duration-500 ease-in-out fixed h-screen z-50 overflow-hidden group`}
      >
        <div className="h-full flex flex-col p-6">
          {/* Logo Section */}
          <div className="mb-12 flex items-center justify-between">
            <Logo size="sm" />
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-50 rounded-xl transition-colors md:hidden"
            >
              <Menu className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 group/nav
                  ${isActive 
                    ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' 
                    : 'text-gray-400 hover:bg-gray-50 hover:text-primary'}
                `}
              >
                <item.icon className={`w-6 h-6 flex-shrink-0 transition-transform duration-300 ${isSidebarOpen ? '' : 'mx-auto'} group-hover/nav:scale-110`} />
                {isSidebarOpen && <span className="font-bold text-sm">{item.label}</span>}
              </NavLink>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="pt-6 border-t border-gray-50">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-red-400 hover:bg-red-50 transition-all group/logout"
            >
              <LogOut className="w-6 h-6 flex-shrink-0 group-hover/logout:-translate-x-1 transition-transform" />
              {isSidebarOpen && <span className="font-bold text-sm">Sign Out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-500 ease-in-out ${isSidebarOpen ? 'pl-80' : 'pl-24'}`}>
        {/* Header */}
        <header className="h-24 px-10 flex items-center justify-between bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-40">
          <div className="flex items-center gap-6 flex-1">
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-xl text-gray-400 hover:text-primary hover:bg-primary/5 transition-all relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 z-50"
                    >
                      <div className="flex items-center justify-between mb-4 px-2">
                        <h4 className="font-black text-sm uppercase tracking-widest text-gray-400">Notifications</h4>
                        <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-1 rounded-lg">3 NEW</span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { title: 'Budget Alert', desc: 'You exceeded your grocery budget.', time: '2m ago' },
                          { title: 'New Achievement', desc: 'You earned the "Super Saver" badge!', time: '1h ago' },
                          { title: 'Bill Reminder', desc: 'Electricity bill due tomorrow.', time: '4h ago' }
                        ].map((n, i) => (
                          <div key={i} className="p-4 hover:bg-gray-50 rounded-2xl transition-all cursor-pointer group">
                            <p className="text-sm font-black text-[#1A1A1A] group-hover:text-primary transition-colors">{n.title}</p>
                            <p className="text-xs text-gray-500 font-medium mb-1">{n.desc}</p>
                            <p className="text-[10px] font-black text-gray-300 uppercase">{n.time}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                    <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Profile */}
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 p-2 bg-white border border-gray-100 rounded-2xl hover:border-primary/20 transition-all"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-black uppercase">
                  {user?.name.charAt(0)}
                </div>
                <div className="text-left hidden lg:block">
                  <p className="text-sm font-black leading-none mb-1">{user?.name.split(' ')[0]}</p>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Standard Member</p>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${showProfileMenu ? 'rotate-180' : 'rotate-0'}`} />
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-64 bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 z-50"
                    >
                      <div className="p-4 border-b border-gray-50 mb-2">
                        <p className="text-sm font-black text-[#1A1A1A]">{user?.name}</p>
                        <p className="text-xs text-gray-400 font-medium truncate">{user?.email}</p>
                      </div>
                      <div className="space-y-1">
                        <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-all text-sm font-bold text-gray-500 hover:text-primary group">
                          <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          My Profile
                        </button>
                        <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-all text-sm font-bold text-gray-500 hover:text-primary group">
                          <Settings className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          Account Settings
                        </button>
                      </div>
                    </motion.div>
                    <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-10 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
