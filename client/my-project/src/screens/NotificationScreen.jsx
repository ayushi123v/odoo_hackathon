import React from 'react';
import { BellRing, ShieldAlert, KeyRound } from 'lucide-react';

export default function NotificationScreen() {
  const notices = [
    { type: "critical", msg: "Server Rack B system alert: Peak Temperature of 78°C detected.", time: "4 mins ago" },
    { type: "warning", msg: "Odoo Developer License Key (LIC-93) is expiring in 12 days.", time: "1 hour ago" },
    { type: "info", msg: "Dev team MacBook Air allocation has been verified by the Compliance Auditor.", time: "1 day ago" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Broadcast Alerts</h1>
        <p className="text-slate-500 mt-1">Unified notification streams across the entire organization framework.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100 overflow-hidden">
        {notices.map((n, i) => (
          <div key={i} className="p-5 flex gap-4 items-start hover:bg-slate-50/50 transition-colors">
            {n.type === 'critical' ? (
              <span className="p-2 bg-rose-50 text-rose-600 rounded-xl"><ShieldAlert className="w-5 h-5" /></span>
            ) : n.type === 'warning' ? (
              <span className="p-2 bg-amber-50 text-amber-600 rounded-xl"><KeyRound className="w-5 h-5" /></span>
            ) : (
              <span className="p-2 bg-blue-50 text-blue-600 rounded-xl"><BellRing className="w-5 h-5" /></span>
            )}
            <div>
              <p className="text-sm font-semibold text-slate-800">{n.msg}</p>
              <span className="text-xs text-slate-400 block mt-1">{n.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}