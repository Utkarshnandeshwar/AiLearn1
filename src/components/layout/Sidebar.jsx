import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Bot, 
  FileUp, 
  FileText, 
  Award, 
  Calendar, 
  TrendingUp, 
  Trophy, 
  User, 
  Settings, 
  ShieldAlert, 
  Sparkles,
  BookOpen
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'ROLE_ADMIN';

  const studentNavItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/ai-chat', label: 'AI Tutor Chat', icon: Bot },
    { path: '/pdf-upload', label: 'PDF Summarizer', icon: FileUp },
    { path: '/notes', label: 'Notes Generator', icon: FileText },
    { path: '/quiz', label: 'Quiz Arena', icon: Award },
    { path: '/study-planner', label: 'Study Planner', icon: Calendar },
    { path: '/progress', label: 'Analytics & Weak Topics', icon: TrendingUp },
    { path: '/achievements', label: 'Badges & Streak', icon: Trophy },
  ];

  const adminNavItems = [
    { path: '/admin', label: 'Admin Dashboard', icon: ShieldAlert, badge: 'Admin' },
  ];

  const commonNavItems = [
    { path: '/profile', label: 'Profile', icon: User },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-slate-800 hidden md:flex flex-col justify-between p-4 h-screen sticky top-0 z-30 shrink-0">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-3 py-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
            <Sparkles className="w-5 h-5 text-white animate-pulse-slow" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-tight gradient-text">AILearn</h1>
            <p className="text-xs text-slate-400 font-medium">AI Personal Assistant</p>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="space-y-1">
          <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase px-3 mb-2">
            Main Menu
          </div>
          {studentNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-600/30 to-purple-600/20 text-brand-300 border border-brand-500/30 shadow-md shadow-brand-500/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] bg-brand-500/20 text-brand-300 border border-brand-500/30 px-2 py-0.5 rounded-full font-semibold">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}

          {isAdmin && (
            <div className="pt-4">
              <div className="text-[11px] font-semibold tracking-wider text-purple-400 uppercase px-3 mb-2">
                Administration
              </div>
              {adminNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-purple-900/40 text-purple-300 border border-purple-500/30'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                      }`
                    }
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-purple-400" />
                      <span>{item.label}</span>
                    </div>
                  </NavLink>
                );
              })}
            </div>
          )}

          <div className="pt-4">
            <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase px-3 mb-2">
              Account
            </div>
            {commonNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-slate-800 text-white border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>

    </aside>
  );
};

export default Sidebar;
