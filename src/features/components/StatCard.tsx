import React from 'react';

const colorClasses: Record<string, string> = {
  'bg-indigo-500': 'bg-purple-100/80 text-purple-700 ring-purple-200/70 dark:bg-purple-950/50 dark:text-purple-200 dark:ring-purple-900/70',
  'bg-amber-500': 'bg-amber-100/80 text-amber-700 ring-amber-200/70 dark:bg-amber-950/45 dark:text-amber-200 dark:ring-amber-900/70',
  'bg-orange-500': 'bg-amber-100/80 text-amber-700 ring-amber-200/70 dark:bg-amber-950/45 dark:text-amber-200 dark:ring-amber-900/70',
  'bg-blue-400': 'bg-cyan-100/80 text-cyan-700 ring-cyan-200/70 dark:bg-cyan-950/50 dark:text-cyan-200 dark:ring-cyan-900/70',
  'bg-blue-500': 'bg-cyan-100/80 text-cyan-700 ring-cyan-200/70 dark:bg-cyan-950/50 dark:text-cyan-200 dark:ring-cyan-900/70',
  'bg-cyan-500': 'bg-cyan-100/80 text-cyan-700 ring-cyan-200/70 dark:bg-cyan-950/50 dark:text-cyan-200 dark:ring-cyan-900/70',
  'bg-emerald-500': 'bg-cyan-100/80 text-cyan-700 ring-cyan-200/70 dark:bg-cyan-950/50 dark:text-cyan-200 dark:ring-cyan-900/70',
};

type StatCardProps = {
  title: string;
  value: React.ReactNode;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  color?: string;
};

export default function StatCard({ title, value, icon: Icon, color = 'bg-indigo-500' }: StatCardProps) {
  return (
    <div className="glass-panel glass-card-hover animate-fade-up group rounded-3xl p-5 sm:p-6">
      <p className="mb-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{title}</p>
      <div className="flex items-center justify-between">
        <h3 className="animate-glow-pulse rounded-lg text-4xl font-black leading-none tracking-tight text-slate-900 dark:text-white">{value}</h3>
        <div className={`rounded-2xl p-4 ring-1 transition-transform duration-300 group-hover:scale-125 ${colorClasses[color] || colorClasses['bg-indigo-500']}`}>
          <Icon className={`h-6 w-6 ${color === 'bg-indigo-500' ? 'neon-icon-purple' : color === 'bg-amber-500' || color === 'bg-orange-500' ? 'neon-icon-yellow' : 'neon-icon-cyan'}`} strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}
