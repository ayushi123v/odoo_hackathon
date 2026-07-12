import React from 'react';

export default function AuditScreen() {
  const auditAssets = [
    { id: 'AF-003', asset: 'Dell laptop', location: 'Desk B12', status: 'Verified' },
    { id: 'AF-021', asset: 'Office chair', location: 'Desk E19', status: 'Missing' },
    { id: 'AF-038', asset: 'Monitor', location: 'Desk E15', status: 'Damaged' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Asset Audit</h1>
        <p className="text-slate-500 mt-1">Record discrepancy findings, verify expected locations, and close the audit cycle.</p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-950/5 p-6 space-y-5">
        <div className="rounded-3xl bg-slate-900 px-5 py-4 text-sm text-slate-100">
          <p className="font-semibold">3 assets: Engineering dept - 1-15 Jul</p>
          <p className="mt-2 text-slate-400">Auditors: A. Rao, S. Iqbal</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
          <div className="grid grid-cols-12 bg-slate-100 text-slate-500 text-xs uppercase tracking-[0.2em] font-semibold px-4 py-3">
            <div className="col-span-5">Asset</div>
            <div className="col-span-5">Expected location</div>
            <div className="col-span-2 text-right">Verification</div>
          </div>
          {auditAssets.map((asset) => (
            <div key={asset.id} className="grid grid-cols-12 items-center gap-3 border-t border-slate-200 px-4 py-4 text-sm text-slate-700">
              <div className="col-span-5">
                <p className="font-semibold text-slate-900">{asset.id}</p>
                <p className="text-slate-500">{asset.asset}</p>
              </div>
              <div className="col-span-5 text-slate-700">{asset.location}</div>
              <div className="col-span-2 text-right">
                <span className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-semibold ${
                  asset.status === 'Verified'
                    ? 'bg-emerald-50 text-emerald-700'
                    : asset.status === 'Missing'
                    ? 'bg-rose-50 text-rose-700'
                    : 'bg-amber-50 text-amber-700'
                }`}>
                  {asset.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-amber-400/30 bg-amber-50 px-4 py-4 text-sm text-amber-900">
          <p className="font-semibold">2 assets flagged - discrepancy report generated automatically</p>
        </div>

        <button className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition">
          Close audit cycle
        </button>
      </div>
    </div>
  );
}
