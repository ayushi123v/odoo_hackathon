import React from 'react';
import { UserCheck, ShieldCheck, Timer } from 'lucide-react';

export default function AllocationDirectoryScreen() {
  const list = [
    { name: "Rahul S.", asset: "Lenovo ThinkPad X1 Carbon", date: "12-May-2024", duration: "Indefinite", auth: "Approved" },
    { name: "Divya N.", asset: "Odoo Enterprise License #24", date: "01-Jan-2024", duration: "1 Year", auth: "Approved" },
    { name: "Siddharth K.", asset: "iPad Air + Pencil Pro", date: "18-Jun-2024", duration: "Temporary (3 months)", auth: "Pending Audit" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Custody & Allocations</h1>
        <p className="text-slate-500 mt-1">Audit ownership history logs and check system security levels.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {list.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center font-bold text-slate-600">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-xs text-slate-400">Allocated: {item.date}</p>
                </div>
              </div>
              <p className="text-sm font-semibold text-slate-700 mt-4 bg-slate-50 py-2 px-3 rounded-lg border">
                💻 {item.asset}
              </p>
            </div>
            <div className="flex justify-between items-center mt-6 border-t pt-4">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Timer className="w-3.5 h-3.5" /> {item.duration}
              </span>
              <span className={`px-2 py-0.5 rounded text-[11px] font-black uppercase ${
                item.auth === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
              }`}>
                {item.auth}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}