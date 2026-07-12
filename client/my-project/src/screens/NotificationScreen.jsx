import React, { useState } from 'react';

export default function NotificationScreen() {
  const [filter, setFilter] = useState('all');
  const items = [
    { id: 1, category: 'all', type: 'booking', message: 'Booking confirmed: Room B2 2:00 to 3:00 PM', time: '1h ago' },
    { id: 2, category: 'all', type: 'approval', message: 'Transfer approved: AF-003 to facilities dept', time: '3h ago' },
    { id: 3, category: 'all', type: 'alert', message: 'Maintenance request AF-0055 approved', time: '18m ago' },
    { id: 4, category: 'all', type: 'booking', message: 'Laptop AF-0019 assigned to Priya Shah', time: '2m ago' },
    { id: 5, category: 'all', type: 'alert', message: 'Audit discrepancy flagged: AF-0088 damaged', time: '2d ago' },
    { id: 6, category: 'all', type: 'booking', message: 'Overdue return: AF-0021 was due 3 days ago', time: '1d ago' },
  ];

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'alert', label: 'Alerts' },
    { id: 'approval', label: 'Approvals' },
    { id: 'booking', label: 'Bookings' },
  ];

  const visibleItems = items.filter((item) => filter === 'all' || item.type === filter);

  const badgeStyles = {
    booking: 'bg-slate-900',
    approval: 'bg-emerald-700',
    alert: 'bg-rose-600',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Activity logs & Notifications</h1>
        <p className="text-slate-500 mt-1">Filter activity by alerts, approvals, bookings, and audit events.</p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6">
        <div className="flex flex-wrap gap-3 pb-5 border-b border-slate-200 mb-5">
          {filters.map((option) => (
            <button
              key={option.id}
              onClick={() => setFilter(option.id)}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                filter === option.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {visibleItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-4 rounded-3xl border border-slate-100 bg-slate-50 px-4 py-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <span className={`mt-1 h-2.5 w-2.5 rounded-full ${badgeStyles[item.type]}`} />
                <div>
                  <p className="font-semibold text-slate-900">{item.message}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</p>
                </div>
              </div>
              <span className="text-xs text-slate-400">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
