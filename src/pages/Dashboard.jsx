import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  Bot,
  FileUp,
  FileText,
  Award,
  Calendar,
  Flame,
  Trophy,
  Sparkles,
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  Target,
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard')
      .then((res) => {
        if (res.data) setSummary(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const activityData = [
    { day: 'Mon', chats: 4, quizzes: 2, notes: 1 },
    { day: 'Tue', chats: 8, quizzes: 3, notes: 2 },
    { day: 'Wed', chats: 5, quizzes: 1, notes: 4 },
    { day: 'Thu', chats: 12, quizzes: 4, notes: 3 },
    { day: 'Fri', chats: 9, quizzes: 5, notes: 2 },
    { day: 'Sat', chats: 15, quizzes: 6, notes: 5 },
    { day: 'Sun', chats: 10, quizzes: 4, notes: 3 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Welcome Banner */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl relative overflow-hidden border border-brand-500/20 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-purple-950/40">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Welcome to your AI Command Center
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Welcome back, {user?.fullName || 'Student'}! 👋
            </h1>
            <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
              You are currently on a <strong className="text-amber-400 font-bold">{user?.streakCount || 1}-Day Learning Streak</strong>. Let's continue mastering your subjects today.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              to="/ai-chat"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-all"
            >
              <Bot className="w-4 h-4" /> Ask AI Tutor
            </Link>
            <Link
              to="/quiz"
              className="px-5 py-2.5 rounded-xl glass-card hover:bg-slate-800 text-slate-200 font-semibold text-xs flex items-center gap-2 transition-all"
            >
              <Award className="w-4 h-4 text-amber-400" /> Start Quiz
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">Total AI Chats</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <Bot className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{summary?.totalChats ?? 0}</div>
          <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" /> +12% this week
          </span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">Uploaded PDFs</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <FileUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{summary?.uploadedPdfs ?? 0}</div>
          <span className="text-[11px] text-slate-400 font-medium mt-1 inline-block">
            Auto Summarized
          </span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">Generated Notes</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{summary?.generatedNotes ?? 0}</div>
          <span className="text-[11px] text-brand-300 font-medium mt-1 inline-block">
            Exportable to PDF
          </span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">Avg Quiz Score</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{summary?.averageQuizScore ?? 0}%</div>
          <span className="text-[11px] text-amber-400 font-medium mt-1 inline-block">
            {summary?.quizCount ?? 0} Quizzes Completed
          </span>
        </div>
      </div>

      {/* Main Charts & Recommendations Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Activity Area Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-lg text-white">Weekly AI Learning Activity</h3>
              <p className="text-xs text-slate-400">AI Tutor chats, quizzes, and note generations</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <span className="w-3 h-3 rounded-full bg-brand-500"></span> Chats
              <span className="w-3 h-3 rounded-full bg-purple-500"></span> Quizzes
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorChats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorQuizzes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="chats" stroke="#6366f1" fillOpacity={1} fill="url(#colorChats)" strokeWidth={2} />
                <Area type="monotone" dataKey="quizzes" stroke="#a855f7" fillOpacity={1} fill="url(#colorQuizzes)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations & Weak Topics */}
        <div className="space-y-6">
          {/* Weak Topic Analysis */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800">
            <div className="flex items-center gap-2 mb-4">
              <BrainCircuit className="w-5 h-5 text-rose-400" />
              <h3 className="font-bold text-sm text-white">Weak Topic Analysis</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Based on recent quiz scores, focus your next study sessions on these topics:
            </p>
            <div className="space-y-2">
              {(summary?.weakTopics || ['Data Structures', 'Algorithm Design']).map((topic, i) => (
                <div key={i} className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-between text-xs">
                  <span className="font-semibold text-rose-300">{topic}</span>
                  <Link to="/ai-chat" className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-1 rounded-md hover:bg-rose-500/30">
                    Review with AI
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Gamification Badge Preview */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-sm text-white">Total Points: {summary?.totalPoints ?? 150}</h3>
              </div>
              <Link to="/achievements" className="text-xs text-brand-400 hover:underline font-medium">
                View Badges
              </Link>
            </div>
            <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-amber-300">Streak Pioneer Badge</h4>
                <p className="text-[11px] text-slate-400">Unlocked by maintaining active daily study</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
