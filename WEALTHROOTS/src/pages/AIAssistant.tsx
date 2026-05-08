import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Sparkles, Brain, History, Lightbulb, MessageSquare, ChevronRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function AIAssistant() {
  const { user } = useAuth();
  const { income } = useData();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hello ${user?.name.split(' ')[0]}! I'm your WealthRoots AI. I've analyzed your family's recent finances. How can I help you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Based on your current spending, you're on track to reach your 'New Car' savings goal by October. If you reduce your 'Dining Out' expenses by 15%, you could achieve it by late August. Would you like me to set up a budget alert for you?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const suggestions = [
    "How is my family spending this month?",
    "Can I afford a new car by December?",
    "Ways to reduce our monthly bills",
    "Analyze my recent grocery spending"
  ];

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col lg:flex-row gap-8">
      {/* Sidebar Content */}
      <div className="hidden lg:flex lg:w-80 flex-col gap-6 overflow-y-auto pr-2">
        {/* Financial Context Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6 overflow-hidden"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="font-black text-[#1A1A1A]">Financial Context</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <p className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Active Members</p>
              <p className="text-sm font-bold text-[#1A1A1A]">4 Family Members</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <p className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Monthly Budget</p>
              <p className="text-sm font-bold text-[#1A1A1A]">₹{income.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <p className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Savings Goal</p>
              <p className="text-sm font-bold text-[#1A1A1A]">New Car (65% met)</p>
            </div>
          </div>
        </motion.div>

        {/* Recent Guidance */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1A1A1A] rounded-[2rem] p-6 text-white overflow-hidden shadow-xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-primary">
              <History className="w-5 h-5" />
            </div>
            <h3 className="font-black">Recent Guidance</h3>
          </div>
          <div className="space-y-3">
            {[
              "Subscription optimization",
              "Education fund advice",
              "Tax-saving strategies"
            ].map((item, i) => (
              <button key={i} className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-left text-xs font-bold text-gray-300 hover:bg-white/10 transition-all flex items-center justify-between group">
                <span className="truncate">{item}</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Main Chat Interface */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden"
      >
        {/* Chat Header */}
        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-700 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <Bot className="w-6 h-6" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#1A1A1A]">WealthRoots AI</h3>
              <p className="text-xs font-bold text-green-500 uppercase tracking-widest">Always Online</p>
            </div>
          </div>
          <button className="p-2.5 bg-gray-50 text-gray-400 rounded-xl hover:text-primary transition-all">
            <Sparkles className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 scrollbar-hide">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} items-start gap-4`}
            >
              {message.role === 'assistant' && (
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0 mt-1 shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
              )}
              <div className={`max-w-[80%] md:max-w-[70%]`}>
                <div
                  className={`p-5 rounded-3xl font-medium leading-relaxed ${
                    message.role === 'user'
                      ? 'bg-primary text-white shadow-xl shadow-primary/20'
                      : 'bg-gray-50 text-[#1A1A1A] border border-gray-100'
                  }`}
                >
                  {message.content}
                </div>
                <p className={`text-[10px] font-black uppercase text-gray-400 mt-2 tracking-widest ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {message.timestamp}
                </p>
              </div>
              {message.role === 'user' && (
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 flex-shrink-0 mt-1 shadow-sm font-black text-xs">
                  {user?.name[0]}
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start items-center gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-gray-50 border border-gray-100 px-6 py-4 rounded-3xl flex gap-1">
                <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 md:p-8 bg-white border-t border-gray-50">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Quick Suggestions */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
              <Lightbulb className="w-4 h-4 text-yellow-500 flex-shrink-0" />
              {suggestions.map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => setInput(suggestion)}
                  className="whitespace-nowrap px-4 py-2 bg-gray-50 border border-gray-100 rounded-full text-xs font-bold text-gray-500 hover:border-primary hover:text-primary transition-all"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form onSubmit={handleSend} className="relative group">
              <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                <MessageSquare className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your financial assistant..."
                className="w-full pl-14 pr-32 py-5 bg-gray-50 border border-gray-100 rounded-2.5xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-[#1A1A1A] font-bold"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="absolute right-3 top-1/2 -translate-y-1/2 btn-primary px-6 py-3 rounded-xl flex items-center gap-2 text-sm disabled:opacity-50 disabled:grayscale transition-all"
              >
                <span className="hidden sm:inline">Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
