import React from 'react';

export default function ReportScreen() {
  const stats = [
    {
      title: 'Most used assets',
      items: ['Room B2: 34 bookings this month', 'Van AF-343: 21 trips this month', 'Projector AF-235: 18 uses'],
    },
    {
      title: 'Idle assets',
      items: ['Camera AF-001: unused 60+ days', 'Chair AF-0410: unused 45 days'],
    },
  ];

  const maintenanceDue = [
    'Forklift AF-0087: service due in 5 days',
    'Laptop AF-0220: 4 years old - nearing retirement',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Reports & Analytics</h1>
        <p className="text-slate-500 mt-1">Utilization, maintenance frequency, and booking heatmap insights.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900 mb-4">Utilization by department</div>
            <div className="space-y-4">
              {['Engineering', 'Sales', 'Support', 'Design', 'Admin'].map((name, index) => (
                <div key={name} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>{name}</span>
                    <span>{35 + index * 8}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className={`h-full rounded-full ${index % 2 === 0 ? 'bg-emerald-500' : 'bg-slate-900'}`} style={{ width: `${35 + index * 8}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900 mb-4">Maintenance frequency</div>
            <div className="h-52 rounded-3xl bg-slate-950/5 p-4 text-slate-700 relative">
              <div className="absolute bottom-2 left-4 h-1.5 w-3/5 rounded-full bg-emerald-600" />
              <div className="absolute bottom-10 left-8 h-1.5 w-1/2 rounded-full bg-emerald-500" />
              <div className="absolute bottom-18 left-16 h-1.5 w-3/5 rounded-full bg-emerald-400" />
              <div className="absolute bottom-28 left-24 h-1.5 w-1/2 rounded-full bg-emerald-700" />
              <div className="absolute bottom-36 left-32 h-1.5 w-2/5 rounded-full bg-emerald-900" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {stats.map((stat) => (
            <div key={stat.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-semibold text-slate-900">{stat.title}</h2>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                {stat.items.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Assets due for maintenance / nearing retirement</h2>
            <p className="text-sm text-slate-500 mt-1">Keep an eye on next service and lifecycle risks.</p>
          </div>
          <button className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition">
            Export report
          </button>
        </div>
        <ul className="mt-5 space-y-3 text-sm text-slate-700">
          {maintenanceDue.map((item) => (
            <li key={item} className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
