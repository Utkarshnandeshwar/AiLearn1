import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { TrendingUp, BrainCircuit, Sparkles, CheckCircle2, ArrowRight, Award, Target, HelpCircle } from 'lucide-react';

const Progress = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/analytics')
      .then((res) => {
        if (res.data) setAnalytics(res.data);
      })
      .catch((err) => console.error('Failed to load analytics:', err))
      .finally(() => setLoading(false));
  }, []);

  const chartData = (analytics?.chartData || []).slice(0, 10).map((q) => ({
    topic: q.topic.length > 12 ? q.topic.substring(0, 12) + '...' : q.topic,
    fullTopic: q.topic,
    scorePercentage: Math.round(q.scorePercentage),
    score: q.score,
    totalQuestions: q.totalQuestions,
  }));

  const weakTopics = analytics?.weakTopics || [];
  const recommendations = analytics?.aiRecommendations || [];

  return (
    <div className="space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-brand-400" /> Analytics & Weak Topic Analysis
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Detailed performance breakdown based on MySQL database evaluation records and automated AI learning path recommendations.
        </p>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-brand-500/10 text-brand-400 border border-brand-500/20">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Average Score</p>
            <h3 className="text-2xl font-black text-white mt-0.5">
              {loading ? '--' : `${analytics?.averageScore || 0}%`}
            </h3>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Highest Score</p>
            <h3 className="text-2xl font-black text-white mt-0.5">
              {loading ? '--' : `${analytics?.highestScore || 0}%`}
            </h3>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Total Quizzes Completed</p>
            <h3 className="text-2xl font-black text-white mt-0.5">
              {loading ? '--' : (analytics?.totalQuizzes || 0)}
            </h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score Trend Bar Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-400" /> Quiz Score Performance by Topic (%)
          </h3>

          <div className="h-64 w-full">
            {loading ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-500 animate-pulse">
                Loading analytics data...
              </div>
            ) : chartData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-500">
                No quiz scores recorded in database. Complete your first quiz in the Quiz Arena!
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="topic" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [`${value}% Accuracy`, 'Score']}
                  />
                  <Bar dataKey="scorePercentage" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Weak Topics Side Card */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BrainCircuit className="w-5 h-5 text-rose-400" />
              <h3 className="font-bold text-sm text-white">Identified Weak Topics</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Topics where quiz accuracy fell below 70%. Focus your next revision sessions here:
            </p>

            <div className="space-y-3">
              {loading ? (
                <div className="text-xs text-slate-500 animate-pulse">Analyzing weak topics...</div>
              ) : weakTopics.length === 0 ? (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300">
                  🎉 Great job! No weak topics detected (all topics above 70% score).
                </div>
              ) : (
                weakTopics.map((topic, index) => (
                  <div key={index} className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs flex items-center justify-between">
                    <span className="font-semibold text-rose-300">{topic}</span>
                    <Link
                      to="/ai-chat"
                      className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white font-medium text-[11px] transition-colors"
                    >
                      Review
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Learning Recommendations */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-base text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-400" /> AI Recommended Next Topics & Actions
        </h3>
        <p className="text-xs text-slate-400">
          Tailored learning recommendations based on your quiz evaluation performance:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {loading ? (
            <div className="col-span-3 text-xs text-slate-500 animate-pulse">Generating AI recommendations...</div>
          ) : (
            recommendations.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl glass-card border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded-full font-semibold">
                      {item.difficulty || 'Intermediate'}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <h4 className="font-bold text-xs text-white leading-snug">{item.title}</h4>
                  {item.reason && <p className="text-[11px] text-slate-400 leading-normal">{item.reason}</p>}
                </div>
                <Link
                  to="/notes"
                  className="text-xs font-semibold text-brand-400 hover:underline flex items-center gap-1 pt-2"
                >
                  Generate AI Notes <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Progress;
