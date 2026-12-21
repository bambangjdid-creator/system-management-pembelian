import React from 'react';
import { motion } from 'framer-motion';
import { Plus, X } from '../../icons';

import { useAppContext } from '../../store/AppContext';


export default function PrForm() {
  const ctx = useAppContext();
  const {
    activeTab,
    canSee,
    user,
    statsLoading,
    stats,
    fetchStats,
    prForm,
    setPrForm,
    suppliers,
    stockMaster,
    calculateAvg,
    calculateEstimasi,
    addItem,
    removeItem,
    updateItem,
    handleSubmitPR,
    isLoading,
    prList,
    poList,
    searchStatus,
    setSearchStatus,
    searchDivision,
    setSearchDivision,
    searchSupplierPR,
    setSearchSupplierPR,
    suppliersFromPR,
    searchDivisionPO,
    setSearchDivisionPO,
    searchSupplierPO,
    setSearchSupplierPO,
    searchDivisionApproval,
    setSearchDivisionApproval,
    openPRDetail,
    openPODetail,
    handleEditPR,
    handleFinishPR,
    handleDeletePR,
    handleAction,
    openPOForm,
    poForm,
    setPoForm,
    handleSubmitPO,
  } = ctx;

  return (
    <>
{activeTab === 'create-pr' && canSee('CREATE PR') && (
  <motion.div key="form" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: 'easeOut' }} className="glass-panel-strong glass-card-hover w-full max-w-none min-w-0 overflow-hidden rounded-3xl p-4 sm:p-6 lg:p-8">
    <div className="mb-6 flex flex-col gap-4 border-b border-cyan-100 pb-5 sm:mb-8 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
      <div>
        <p className="mb-1 text-[10px] font-black uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">Purchase · Request</p>
        <h3 className="gradient-heading text-xl font-black tracking-tight sm:text-2xl">NEW PURCHASE REQUEST</h3>
        <p className="mt-1 text-xs font-bold text-slate-500">NO PR: <span className="text-purple-600 dark:text-purple-300">AUTO-GENERATED</span></p>
      </div>
      <div className="w-fit rounded-2xl border border-purple-200/70 bg-white/70 px-4 py-3 shadow-[0_8px_24px_-18px_rgba(168,85,247,0.65)] sm:text-right dark:border-purple-900/60 dark:bg-slate-800/60">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Requester</p>
        <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{user.displayName}</p>
        <p className="text-[10px] font-bold text-purple-600 dark:text-purple-300">{user.division}</p>
      </div>
    </div>
    
    <form onSubmit={handleSubmitPR} className="space-y-6">
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">Supplier</label>
        <select className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100" value={prForm.supplier} onChange={e => setPrForm({...prForm, supplier: e.target.value})} required>
          <option value="">Select Supplier</option>
          {suppliers.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="space-y-4 pb-1">
        {prForm.items.map((item, index) => (
          <div key={index} className="relative rounded-2xl border border-slate-200/80 bg-white/70 p-4 shadow-sm transition-all duration-200 hover:border-cyan-300/80 hover:shadow-[0_10px_30px_-24px_rgba(6,182,212,0.65)] sm:p-6 dark:border-slate-700/80 dark:bg-slate-800/45 dark:hover:border-cyan-800">
            {prForm.items.length > 1 && (
              <button type="button" onClick={() => removeItem(index)} className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-rose-200 bg-white text-rose-600 shadow-sm transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 dark:border-rose-900 dark:bg-slate-900 dark:text-rose-300 dark:hover:bg-rose-950/40">
                <X className="w-4 h-4" />
              </button>
            )}
            
            <div className="mb-4">
              <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase tracking-wider">Item #{index + 1}</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white" value={item.itemName} onChange={e => updateItem(index, 'itemName', e.target.value)} required disabled={!prForm.supplier}>
                <option value="">Select Item</option>
                {stockMaster.filter(s => s.supplier === prForm.supplier).map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(150px,0.8fr)_minmax(150px,0.8fr)_minmax(360px,2fr)] lg:items-stretch">
              <div>
                <label className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-400">Qty Requested</label>
                <div className="relative">
                  <input type="number" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-14 text-sm focus:border-cyan-500 focus:outline-none focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" value={item.qty} onChange={e => updateItem(index, 'qty', e.target.value)} required />
                  <span className="absolute right-4 top-3 text-xs font-bold text-slate-400">{item.unit}</span>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-400">Stock Onhand</label>
                <input type="number" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-cyan-500 focus:outline-none focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" value={item.stockOnhand} onChange={e => updateItem(index, 'stockOnhand', e.target.value)} required />
              </div>

            <div className="min-w-0 rounded-xl border border-cyan-100/80 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-900/60">
              <div className="mb-2 flex items-center justify-between gap-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sales History (B1-B3)</label>
                <div className="flex items-center gap-2 text-right">
                  <span className="text-[9px] font-bold uppercase text-slate-400">Avg</span>
                  <span className="text-xs font-black text-indigo-600 dark:text-indigo-300">{calculateAvg(item).toFixed(1)}</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 xl:grid-cols-[repeat(3,minmax(0,1fr))_minmax(190px,1.35fr)] xl:items-center">
                <input type="number" aria-label="Sales history B1" placeholder="B1" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" value={item.b1} onChange={e => updateItem(index, 'b1', e.target.value)} />
                <input type="number" aria-label="Sales history B2" placeholder="B2" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" value={item.b2} onChange={e => updateItem(index, 'b2', e.target.value)} />
                <input type="number" aria-label="Sales history B3" placeholder="B3" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" value={item.b3} onChange={e => updateItem(index, 'b3', e.target.value)} />
                <div className="flex min-h-10 items-center gap-2 rounded-lg border border-purple-200/70 bg-purple-50/70 px-3 py-2 dark:border-purple-900/60 dark:bg-purple-950/25">
                  <span className="shrink-0 text-[9px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Estimasi</span>
                  <span className="text-xs font-bold leading-snug text-indigo-700 dark:text-purple-200">{Math.round(calculateEstimasi(item))} hari</span>
                </div>
              </div>
            </div>
            </div>
          </div>
        ))}
      </div>

      <button type="button" onClick={addItem} className="neon-badge mb-4 flex w-full items-center justify-center gap-2 rounded-2xl border-dashed py-3 font-bold text-cyan-700 transition-all hover:-translate-y-0.5 hover:border-purple-300 hover:text-purple-700 dark:text-cyan-200 dark:hover:border-purple-800 dark:hover:text-purple-200">
        <Plus className="w-4 h-4" /> Add Item
      </button>

      <div className="mb-8">
        <label className="block text-sm font-bold text-slate-700 mb-2">Overall Notes (Optional)</label>
        <textarea 
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none" 
          rows={3} 
          value={prForm.notes || ''} 
          onChange={e => setPrForm({...prForm, notes: e.target.value})} 
          placeholder="Masukkan catatan tambahan di sini..."
        ></textarea>
      </div>

      <button type="submit" disabled={isLoading} className="w-full rounded-xl bg-gradient-to-r from-cyan-600 via-cyan-600 to-purple-600 py-4 font-extrabold text-white shadow-[0_12px_30px_-14px_rgba(6,182,212,0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-14px_rgba(168,85,247,0.55)] disabled:cursor-wait disabled:opacity-60">
        {isLoading ? 'SUBMITTING...' : 'SUBMIT PURCHASE REQUEST'}
      </button>
    </form>
  </motion.div>
)}
    </>
  );
}
