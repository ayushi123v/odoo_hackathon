import React, { useState } from 'react';

export default function AllocationDirectoryScreen() {
  const [asset, setAsset] = useState('AF-0114 - Dell laptop');
  const [allocatedUser, setAllocatedUser] = useState('Priya Shah');
  const [allocatedDept, setAllocatedDept] = useState('Engineering');
  const [fromUser] = useState('Priya Shah');
  const [toUser, setToUser] = useState('');
  const [reason, setReason] = useState('');

  const history = [
    { date: 'Mar 12', text: `Allocated to ${allocatedUser} - ${allocatedDept}` },
    { date: 'Jan 04', text: 'Returned by Arjun Nair - condition: good' },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Allocation & Transfer</h1>
        <p className="text-slate-500 mt-1">Submit transfer requests for assets that are already allocated.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
        <div className="space-y-5">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Asset</label>
            <input
              type="text"
              value={asset}
              onChange={(e) => setAsset(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
            />
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-4 text-sm text-rose-700">
            <p className="font-semibold">Already Allocated to {allocatedUser} ({allocatedDept})</p>
            <p className="mt-1">Direct re-allocation is blocked - submit a transfer request below.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Transfer Request</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">From</label>
                <input
                  type="text"
                  value={fromUser}
                  readOnly
                  className="w-full rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">To</label>
                <input
                  type="text"
                  value={toUser}
                  onChange={(e) => setToUser(e.target.value)}
                  placeholder="Select employee..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Reason</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={5}
                placeholder="Enter transfer reason..."
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none resize-none"
              />
            </div>

            <button className="rounded-2xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition">
              Submit Request
            </button>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h2 className="text-sm font-semibold text-slate-900">Allocation history</h2>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              {history.map((item, index) => (
                <p key={index}>{item.date} - {item.text}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
