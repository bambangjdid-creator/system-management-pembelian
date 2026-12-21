import React from 'react';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { LogOut, Menu, Moon, Sun } from '../../icons';
import type { AppUser } from '../../lib/types';

type HeaderProps = {
  activeTab: string;
  user: AppUser;
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  handleLogout: () => void;
};

export default function Header({ activeTab, user, isDarkMode, setIsDarkMode, setMobileMenuOpen, sidebarOpen, setSidebarOpen, handleLogout }: HeaderProps) {
  const displayName = user.displayName || user.fullName || user.username || 'User';

  return (
    <header className="mb-7 flex justify-between items-center gap-4 animate-fade-up">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="glass-panel rounded-xl p-2.5 text-slate-600 shadow-sm transition hover:border-cyan-400 hover:text-cyan-600 md:hidden dark:text-slate-300"
          aria-label="Open Menu"
          title="Buka menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="glass-panel hidden rounded-xl p-2.5 text-slate-600 shadow-sm transition hover:border-cyan-400 hover:text-cyan-600 md:inline-flex dark:text-slate-300"
          aria-label={sidebarOpen ? 'Tutup menu utama' : 'Buka menu utama'}
          aria-expanded={sidebarOpen}
          title={sidebarOpen ? 'Tutup menu utama' : 'Buka menu utama'}
        >
          {sidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeftOpen className="h-5 w-5" />}
        </button>
        <h2 className="gradient-heading text-xl md:text-2xl font-black tracking-tight capitalize">{activeTab.replace('-', ' ')}</h2>
      </div>
      <div className="flex items-center gap-3 md:gap-4">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="relative h-10 w-[72px] rounded-full border border-cyan-300/40 bg-gradient-to-r from-cyan-100/80 via-purple-100/70 to-amber-100/70 p-1 shadow-[0_0_18px_rgba(6,182,212,0.16)] transition-all hover:shadow-[0_0_24px_rgba(168,85,247,0.28)] dark:border-cyan-800/60 dark:from-cyan-950/70 dark:via-purple-950/60 dark:to-amber-950/40"
          aria-label="Toggle Theme"
          aria-pressed={isDarkMode}
          title="Ganti Tema"
        >
          <span className={`flex h-7 w-7 items-center justify-center rounded-full bg-white text-amber-500 shadow-md transition-transform duration-300 dark:bg-slate-800 ${isDarkMode ? 'translate-x-8 text-cyan-300' : 'translate-x-0'}`}>
            {isDarkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </span>
        </button>
        <div className="glass-panel flex items-center gap-3 rounded-xl px-3 py-2 shadow-sm transition-colors duration-300 md:px-4">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">{displayName[0]?.toUpperCase()}</div>
          <span className="font-extrabold text-slate-700 dark:text-slate-200 text-sm hidden sm:inline">{displayName}</span>
        </div>
        <button onClick={handleLogout} className="glass-panel rounded-xl p-2.5 font-bold text-rose-500 shadow-sm transition-all hover:border-rose-300 hover:bg-rose-50/40 dark:hover:border-rose-800 dark:hover:bg-rose-950/20" title="Keluar">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
