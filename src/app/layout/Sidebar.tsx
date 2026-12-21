import React from 'react';
import { AlertTriangle, Check, CheckCircle2, Clock, FileText, LayoutDashboard, Package, Plus, Settings, ShoppingBag, Upload } from '../../icons';
import SidebarItem from '../../features/components/SidebarItem';
import { isAdmin } from '../../lib/permissions';
import type { AppUser } from '../../lib/types';

type SidebarProps = {
  user: AppUser;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  canSee: (menu: string) => boolean;
  googleToken: string | null;
  handleGoogleLogin: () => void;
  collapsed: boolean;
};

export default function Sidebar({ user, activeTab, setActiveTab, canSee, googleToken, handleGoogleLogin, collapsed }: SidebarProps) {
  return (
    <aside className={`glass-panel-strong sticky top-0 hidden h-screen shrink-0 flex-col border-y-0 border-l-0 border-r border-cyan-100/70 p-3 transition-[width] duration-300 dark:border-cyan-900/40 md:flex ${collapsed ? 'w-[76px]' : 'w-64 p-5'}`}>
      <div className={`mb-8 flex items-center px-2 font-black text-slate-900 dark:text-slate-100 ${collapsed ? 'justify-center' : 'gap-3'}`}>
        <ShoppingBag className="w-6 h-6 text-cyan-500 neon-icon-cyan animate-float" />
        {!collapsed && <span className="gradient-heading tracking-tight">Sist. Pembelian</span>}
      </div>
      <nav className="flex-1 space-y-2">
        {canSee('DASHBOARD') && <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} collapsed={collapsed} />}
        {canSee('CREATE PR') && <SidebarItem icon={Plus} label="Create PR" active={activeTab === 'create-pr'} onClick={() => setActiveTab('create-pr')} collapsed={collapsed} />}
        {canSee('PR HISTORY') && <SidebarItem icon={FileText} label="PR History" active={activeTab === 'history'} onClick={() => setActiveTab('history')} collapsed={collapsed} />}
        {canSee('PO HISTORY') && <SidebarItem icon={ShoppingBag} label="PO History" active={activeTab === 'po-history'} onClick={() => setActiveTab('po-history')} collapsed={collapsed} />}
        {canSee('PURCHASE') && <SidebarItem icon={ShoppingBag} label="Purchase Queue" active={activeTab === 'purchase-queue'} onClick={() => setActiveTab('purchase-queue')} collapsed={collapsed} />}
        {canSee('APPROVAL') && <SidebarItem icon={CheckCircle2} label="Approvals" active={activeTab === 'approvals'} onClick={() => setActiveTab('approvals')} collapsed={collapsed} />}
        {canSee('STOK GUDANG') && <SidebarItem icon={Package} label="Stok Gudang" active={activeTab === 'wms-stock'} onClick={() => setActiveTab('wms-stock')} collapsed={collapsed} />}
        {canSee('STOK GUDANG') && <SidebarItem icon={Upload} label="Stok Awal Gudang" active={activeTab === 'wms-opening'} onClick={() => setActiveTab('wms-opening')} collapsed={collapsed} />}
        {canSee('STOK GUDANG') && <SidebarItem icon={Clock} label="Expiry Monitor" active={activeTab === 'wms-expiry'} onClick={() => setActiveTab('wms-expiry')} collapsed={collapsed} />}
        {canSee('STOK GUDANG') && <SidebarItem icon={AlertTriangle} label="Master Konversi" active={activeTab === 'wms-conversions'} onClick={() => setActiveTab('wms-conversions')} collapsed={collapsed} />}
        {isAdmin(user) && <SidebarItem icon={Settings} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} collapsed={collapsed} />}
      </nav>
      <div className="mt-auto space-y-2 border-t border-slate-200/50 pt-4 dark:border-slate-700/70">
        {!googleToken ? (
          <button onClick={handleGoogleLogin} className={`flex w-full items-center rounded-xl py-3 font-semibold text-slate-600 transition-all hover:bg-cyan-50 dark:text-slate-300 dark:hover:bg-slate-800 ${collapsed ? 'justify-center px-0' : 'gap-3 px-3 text-left'}`} title={collapsed ? "Hubungkan Google" : undefined}>
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
            {!collapsed && <span className="text-sm">Hubungkan Google</span>}
          </button>
        ) : (
          <div className={`flex items-center rounded-xl border border-cyan-200/60 bg-cyan-50/50 py-3 font-bold text-cyan-700 dark:border-cyan-900 dark:bg-cyan-950/20 dark:text-cyan-300 ${collapsed ? 'justify-center px-0' : 'gap-3 px-3'}`} title={collapsed ? "Google Aktif" : undefined}>
            <Check className="w-4 h-4" />
            {!collapsed && <span className="text-[10px] uppercase">Google Aktif</span>}
          </div>
        )}
      </div>
    </aside>
  );
}
