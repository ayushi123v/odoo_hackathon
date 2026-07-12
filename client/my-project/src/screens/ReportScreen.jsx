import React from 'react';
import { FileDown, FileCheck, CheckCircle2 } from 'lucide-react';

export default function ReportScreen() {
  const logs = [
    { report: "Q2 Operational Asset Allocation Sheet", ext: "PDF", size: "3.2 MB" },
    { report: "Comprehensive Compliance Audit Export", ext: "XLSX", size: "12.4 MB" },
    { report: "Hardware Maintenance Breakdown Cost Index", ext: "PDF", size: "1.8 MB" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Performance Reports</h1>
        <p className="text-slate-500 mt-1">Export system records, telemetry analysis, and operation logs instantly.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y">
        {logs.map((log, i) => (
          <div key={i} className="p-6 flex justify-between items-center hover:bg-slate-50/50 transition-all">
            <div className="flex gap-4 items-center">
              <span className="w-10 h-10 rounded-xl bg-purple-50 text-odoo-purple font-black text-xs flex items-center justify-center">
                {log.ext}
              </span>
              <div>
                <h4 className="font-bold text-slate-800">{log.report}</h4>
                <p className="text-xs text-slate-400">Verified System Data • {log.size}</p>
              </div>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-all shadow-sm">
              <FileDown className="w-3.5 h-3.5" /> Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}