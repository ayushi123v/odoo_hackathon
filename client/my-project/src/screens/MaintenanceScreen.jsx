import React from 'react';
import { AlertCircle, Calendar, ShieldAlert } from 'lucide-react';

export default function MaintenanceScreen() {
  const tickets = [
    { id: "MNT-129", asset: "Macbook Air M2 (Keys Jammed)", priority: "Low", status: "In Progress" },
    { id: "MNT-430", asset: "Server Rack B Cooling Failure", priority: "Critical", status: "Open" },
    { id: "MNT-908", asset: "Office Printer Drum Failure", priority: "Medium", status: "Resolved" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Maintenance & Repair Tickets</h1>
        <p className="text-slate-500 mt-1">Track breakdown recovery and hardware service requests.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tickets.map((t, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold font-mono text-slate-400">{t.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                  t.priority === 'Critical' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                  t.priority === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-slate-50 text-slate-700'
                }`}>
                  {t.priority} Priority
                </span>
              </div>
              <h4 className="font-bold text-slate-800">{t.asset}</h4>
            </div>
            <div className="flex justify-between items-center mt-6 border-t pt-4">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Scheduled 1h ago
              </span>
              <span className="text-xs font-bold text-odoo-purple bg-purple-50 px-2 py-0.5 rounded">{t.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}