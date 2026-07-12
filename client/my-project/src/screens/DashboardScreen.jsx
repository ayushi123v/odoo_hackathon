import React from 'react';
import { ShieldCheck, HardDrive, AlertOctagon, Timer, BarChart3 } from 'lucide-react';

export default function DshboardScreen() {
  const cards = [
    { title: "Total Registered Assets", value: "348 Items", desc: "Hardware + Software Licenses", icon: <HardDrive className="w-5 h-5 text-blue-500" />, bg: "bg-blue-50" },
    { title: "Active Allocations", value: "194 Users", desc: "94% utilization efficiency", icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />, bg: "bg-emerald-50" },
    { title: "Pending Maintenance Tasks", value: "8 Tickets", desc: "3 critical items flag", icon: <AlertOctagon className="w-5 h-5 text-rose-500" />, bg: "bg-rose-50" },
    { title: "Avg Resolution Time", value: "3.2 Hours", desc: "Fast service response rate", icon: <Timer className="w-5 h-5 text-amber-500" />, bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Asset & Maintenance Operations</h1>
          <p className="text-slate-500 mt-1">Global monitoring portal sync state: Live 🟢</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">{card.title}</p>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">{card.value}</h2>
              <p className="text-xs text-slate-500 mt-1">{card.desc}</p>
            </div>
            <div className={`p-4 rounded-2xl ${card.bg}`}>{card.icon}</div>
          </div>
        ))}
      </div>

      {/* QUICK SYSTEM STATUS */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-odoo-purple" /> System Efficiency Metrics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-4 rounded-xl">
            <span className="text-xs text-slate-500">Asset Health Status</span>
            <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
              <div className="bg-emerald-500 h-full w-[94%]" />
            </div>
            <span className="text-xs font-bold text-emerald-600 block mt-1">94% Healthy</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl">
            <span className="text-xs text-slate-500">Scheduled Audits Complete</span>
            <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
              <div className="bg-blue-500 h-full w-[80%]" />
            </div>
            <span className="text-xs font-bold text-blue-600 block mt-1">80% Checked</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl">
            <span className="text-xs text-slate-500">Inventory Sync SLA</span>
            <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
              <div className="bg-purple-500 h-full w-[99%]" />
            </div>
            <span className="text-xs font-bold text-purple-600 block mt-1">99.8% Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
}