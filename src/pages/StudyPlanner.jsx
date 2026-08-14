import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { Calendar, Sparkles, CheckSquare, Square, Clock, Trash2, Loader2, BookOpen } from 'lucide-react';

const StudyPlanner = () => {
  const [subject, setSubject] = useState('');
  const [examDate, setExamDate] = useState('');
  const [dailyHours, setDailyHours] = useState('3');
  const [generating, setGenerating] = useState(false);
  const [plans, setPlans] = useState([]);
  const [activePlan, setActivePlan] = useState(null);

  const { showToast } = useToast();

  useEffect(() => {
    fetchStudyPlans();
  }, []);

  const fetchStudyPlans = async () => {
    try {
      const res = await api.get('/studyplan/list');
      if (res.data) {
        setPlans(res.data);
        if (res.data.length > 0 && !activePlan) {
          setActivePlan(res.data[0]);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    if (!subject || !examDate) {
      showToast('Please enter subject and exam date', 'error');
      return;
    }

    setGenerating(true);
    try {
      const res = await api.post('/studyplan/create', { subject, examDate, dailyHours });
      if (res.data) {
        showToast('AI Study Plan schedule generated!', 'success');
        setActivePlan(res.data);
        fetchStudyPlans();
        setSubject('');
      }
    } catch (err) {
      showToast(err || 'Failed to generate study plan', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleDeletePlan = async (id) => {
    try {
      await api.delete(`/studyplan/${id}`);
      showToast('Study plan deleted', 'info');
      setPlans((prev) => prev.filter((p) => p.id !== id));
      if (activePlan?.id === id) setActivePlan(null);
    } catch (err) {
      showToast('Failed to delete study plan', 'error');
    }
  };

  const parseSchedule = (scheduleJson) => {
    try {
      return JSON.parse(scheduleJson);
    } catch (e) {
      return [];
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Calendar className="w-6 h-6 text-emerald-400" /> AI Study Schedule Planner
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Input your target exam date & available study hours to receive an optimized day-by-day breakdown schedule.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Creation Form & Plans List */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800">
            <h3 className="font-bold text-sm text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" /> Create New Schedule
            </h3>

            <form onSubmit={handleCreatePlan} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Subject / Course</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Distributed Systems Exam"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Exam Date</label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Daily Available Study Hours</label>
                <select
                  value={dailyHours}
                  onChange={(e) => setDailyHours(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="2">2 Hours / Day</option>
                  <option value="3">3 Hours / Day</option>
                  <option value="4">4 Hours / Day</option>
                  <option value="6">6 Hours / Day</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={generating}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Calendar className="w-4 h-4" />}
                {generating ? 'Calculating Schedule...' : 'Generate AI Study Schedule'}
              </button>
            </form>
          </div>

          {/* Active Plans List */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800">
            <h3 className="font-bold text-sm text-white mb-3">Your Schedules ({plans.length})</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {plans.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setActivePlan(p)}
                  className={`p-3 rounded-2xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                    activePlan?.id === p.id
                      ? 'bg-emerald-950/40 border-emerald-500/50 text-white font-semibold'
                      : 'glass-card border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="truncate pr-2">
                    <div className="truncate">{p.subject}</div>
                    <div className="text-[10px] text-slate-500">Exam: {p.studyDate}</div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDeletePlan(p.id); }}
                    className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Schedule Display */}
        <div className="lg:col-span-2 glass-panel p-6 md:p-8 rounded-3xl border border-slate-800">
          {activePlan ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-white">{activePlan.subject}</h2>
                  <span className="text-xs text-emerald-400 flex items-center gap-1.5 mt-1 font-medium">
                    <Clock className="w-3.5 h-3.5" /> Pace: {activePlan.duration} | Target Date: {activePlan.studyDate}
                  </span>
                </div>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full font-bold">
                  {activePlan.status}
                </span>
              </div>

              <div className="space-y-4">
                {parseSchedule(activePlan.scheduleJson).map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-2xl glass-card border border-slate-800 flex items-start gap-4 hover:border-emerald-500/30 transition-all"
                  >
                    <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-extrabold text-xs shrink-0">
                      {item.day || `Day ${index + 1}`}
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="font-bold text-xs text-white">{item.focus}</h4>
                      <p className="text-xs text-slate-400">{item.topics}</p>
                      <div className="text-[10px] text-slate-500 font-medium">Target Duration: {item.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500">
              <BookOpen className="w-12 h-12 text-slate-700 mb-3" />
              <h4 className="font-bold text-sm text-slate-300">No Study Schedule Selected</h4>
              <p className="text-xs max-w-sm mt-1">Generate a new schedule or select an existing one to view your daily task breakdown.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudyPlanner;
