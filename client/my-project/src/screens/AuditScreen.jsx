import React from 'react';
import { ShieldAlert, FileCheck2, ClipboardList } from 'lucide-react';

export default function AuditScreen() {
  const checklists = [
    { title: "Physical Serial Verification", items: "12 Assets", date: "Quarterly Target", rate: "100%" },
    { title: "License Agreement Compliancy", items: "8 Vendor keys", date: "Yearly Review", rate: "92%" },
    { title: "Active Maintenance Checkup", items: "15 Devices", date: "Monthly Target", rate: "80%" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Compliance & Auditing</h1>
        <p className="text-slate-500 mt-1">Audit verification portals and discrepancy check lists.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {checklists.map((chk, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <ClipboardList className="w-6 h-6 text-odoo-purple" />
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{chk.date}</span>
              </div>
              <h4 className="font-bold text-slate-800 text-lg leading-tight">{chk.title}</h4>
              <p className="text-xs text-slate-500 mt-1">{chk.items} currently indexed</p>
            </div>
            <div className="mt-6 border-t pt-4 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500">Current Health</span>
              <span className="text-sm font-black text-emerald-600">{chk.rate} Verified</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}