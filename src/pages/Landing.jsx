import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Bot, FileText, Award, Calendar, ArrowRight, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: Bot,
      title: 'AI Chat Tutor',
      desc: 'Ask questions 24/7 and receive instant, personalized step-by-step explanations powered by Google Gemini API.',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      icon: FileText,
      title: 'PDF Summarizer & Notes',
      desc: 'Upload complex textbooks or PDFs and instantly generate structured notes, executive summaries, and key points.',
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: Award,
      title: 'AI MCQ Quiz Arena',
      desc: 'Test your knowledge with auto-generated interactive quizzes, detailed answer explanations, and weak topic analysis.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Calendar,
      title: 'Smart Study Planner',
      desc: 'Input your exam date and daily hours to receive an optimized day-by-day learning schedule tailored to your goals.',
      color: 'from-emerald-500 to-teal-600',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-brand-500 selection:text-white">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-slate-800/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-black text-xl tracking-tight gradient-text">AILearn</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="text-sm font-semibold text-slate-300 hover:text-white transition-colors px-4 py-2"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="text-sm font-semibold bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-brand-500/25 transition-all transform hover:-translate-y-0.5"
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-600/20 blur-3xl rounded-full pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 font-medium text-xs mb-8">
            <Zap className="w-4 h-4 text-brand-400" />
            Powered by Next-Gen AI Personal Learning Engine
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Master Any Subject Faster with Your <br className="hidden md:inline" />
            <span className="gradient-text">AI Personal Learning Assistant</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-10">
            Summarize PDFs, generate structured study notes, take interactive AI-generated quizzes, and track weak topics with your personal 24/7 intelligent tutor.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 font-bold text-white shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1"
            >
              Start Learning Now <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-slate-800 font-semibold text-slate-300 flex items-center justify-center gap-2 transition-all"
            >
              Student & Admin Portal
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Feature Cards Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-slate-800/60">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold mb-4">All-In-One AI Learning Ecosystem</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            Designed for students and educators to accelerate comprehension and boost academic performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 shadow-md`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-white mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">{f.desc}</p>
                </div>
                <div className="flex items-center text-xs font-semibold text-brand-400 gap-1">
                  Explore Feature <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="border-t border-slate-800 py-8 px-6 text-center text-slate-500 text-xs">
        <p>© 2026 AILearn AI Personal Learning Assistant. Built with Spring Boot 3 & React.</p>
      </footer>
    </div>
  );
};

export default Landing;
