import React from 'react';

type SidebarItemProps = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  onClick: () => void;
  collapsed?: boolean;
};

export default function SidebarItem({ icon: Icon, label, active, onClick, collapsed = false }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      title={collapsed ? label : undefined}
      aria-label={label}
      className={`flex w-full items-center rounded-xl px-4 py-3 transition-all duration-200 ${collapsed ? 'justify-center px-0' : 'gap-3'} ${
        active
          ? 'bg-gradient-to-r from-cyan-500 via-cyan-500 to-purple-500 text-white shadow-[0_8px_24px_-12px_rgba(6,182,212,0.75)] font-extrabold ring-1 ring-white/30'
          : 'text-slate-600 dark:text-slate-300 hover:bg-cyan-50/80 dark:hover:bg-cyan-950/30 hover:text-cyan-700 dark:hover:text-cyan-300 font-semibold'
      }`}
    >
      <Icon className="h-5 w-5 shrink-0" />
      {!collapsed && <span className="truncate font-medium">{label}</span>}
    </button>
  );
}
