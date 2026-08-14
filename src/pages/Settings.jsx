import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { Settings as SettingsIcon, Moon, Bell, Cpu, Volume2, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Settings = () => {
  const { showToast } = useToast();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [voiceSpeechEnabled, setVoiceSpeechEnabled] = useState(true);

  const handleSave = () => {
    showToast('Preferences saved successfully!', 'success');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-brand-400" /> Platform Settings & Preferences
        </h1>
        <p className="text-xs text-slate-400 mt-1">Configure AI engine models, themes, and notification triggers.</p>
      </div>

      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 space-y-6">
        {/* Gemini Engine Config */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Cpu className="w-4 h-4 text-brand-400" /> AI Engine Core
            </div>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> AI Engine Active
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            Real-time REST API integration for automated tutoring, quizzes & document analysis.
          </p>
        </div>

        {/* Preferences Toggle List */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between p-3 rounded-2xl glass-card border border-slate-800">
            <div className="flex items-center gap-3">
              <Moon className="w-4 h-4 text-purple-400" />
              <div>
                <h4 className="text-xs font-bold text-white">Theme Mode</h4>
                <p className="text-[11px] text-slate-400">Default Dark Glassmorphic Design</p>
              </div>
            </div>
            <span className="text-xs text-brand-400 font-bold">Dark Mode</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl glass-card border border-slate-800">
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <div>
                <h4 className="text-xs font-bold text-white">Web Speech API Voice Assistant</h4>
                <p className="text-[11px] text-slate-400">Enable microphone voice-to-text in AI Tutor</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={voiceSpeechEnabled}
              onChange={(e) => setVoiceSpeechEnabled(e.target.checked)}
              className="w-4 h-4 accent-brand-600 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl glass-card border border-slate-800">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-amber-400" />
              <div>
                <h4 className="text-xs font-bold text-white">Daily Streak & Exam Alerts</h4>
                <p className="text-[11px] text-slate-400">Receive notifications for study schedule targets</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
              className="w-4 h-4 accent-brand-600 rounded cursor-pointer"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-brand-500/20 transition-all"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
};

export default Settings;
