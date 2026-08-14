import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Trophy, Flame, Award, Star, CheckCircle, Shield } from 'lucide-react';

const Achievements = () => {
  const { user } = useAuth();
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/achievements')
      .then((res) => {
        if (res.data) setAchievements(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const allBadges = [
    { title: 'First Quiz Explorer', desc: 'Completed your first AI-generated quiz test.', points: 50, icon: Award, color: 'from-blue-500 to-indigo-600' },
    { title: 'Perfect 100% Score Master', desc: 'Achieved 100% score on an MCQ quiz.', points: 150, icon: Star, color: 'from-amber-500 to-orange-600' },
    { title: '3-Day Study Streak Pioneer', desc: 'Maintained active daily study for 3 days.', points: 100, icon: Flame, color: 'from-purple-500 to-pink-600' },
    { title: 'AI Tutor Scholar', desc: 'Asked 10+ detailed academic questions.', points: 120, icon: Trophy, color: 'from-emerald-500 to-teal-600' },
  ];

  const unlockedNames = achievements.map((a) => a.badge);
  const totalPoints = achievements.reduce((acc, a) => acc + (a.points || 0), 0);

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Header Banner */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-amber-500/20 bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-400" /> Gamification & Rewards
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">
            Achievement Badges & Points
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Complete study schedules, solve quizzes, and maintain daily study streaks to unlock badges.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center font-black text-xl">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">{totalPoints} Pts</div>
            <div className="text-[11px] text-amber-400 font-semibold">{user?.streakCount || 1}-Day Streak Active</div>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4">Badges Collection</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {allBadges.map((badge, idx) => {
            const isUnlocked = unlockedNames.includes(badge.title);
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-3xl border transition-all flex flex-col justify-between ${
                  isUnlocked
                    ? 'glass-card border-amber-500/40 shadow-lg shadow-amber-500/10'
                    : 'glass-panel border-slate-800 opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center shadow-md`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {isUnlocked ? (
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Unlocked
                      </span>
                    ) : (
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-2.5 py-1 rounded-full font-semibold">
                        Locked
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-sm text-white mb-1">{badge.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">{badge.desc}</p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-400">+{badge.points} Points</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Achievements;
