import React from 'react';

export default function MaintenanceScreen() {
  const columns = [
    {
      title: 'Pending',
      cards: [
        { id: 'AF-0062', title: 'Projector bulb not turning on' },
      ],
    },
    {
      title: 'Approved',
      cards: [
        { id: 'AF-003', title: 'Air con noisy compressor' },
      ],
    },
    {
      title: 'Technician assigned',
      cards: [
        { id: 'AF-0078', title: 'Forklift tech R Varma' },
      ],
    },
    {
      title: 'In progress',
      cards: [
        { id: 'AF-007', title: 'Printer Jam - parts ordered' },
      ],
    },
    {
      title: 'Resolved',
      cards: [
        { id: 'AF-973', title: 'Chair repair resolved 7 Jul' },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Maintenance Management</h1>
        <p className="text-slate-500 mt-1">Approval workflow and service tracking for asset repairs.</p>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[960px] grid gap-4 lg:grid-cols-5">
          {columns.map((column) => (
            <div key={column.title} className="rounded-3xl border border-slate-200 bg-white shadow-sm p-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 mb-4">{column.title}</h2>
              <div className="space-y-3">
                {column.cards.map((card) => (
                  <div key={card.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 shadow-sm">
                    <p className="font-semibold text-slate-900">{card.id}</p>
                    <p className="mt-2 leading-tight">{card.title}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-500">Approving a card moves the asset to under maintenance, resolving returns it to available.</p>
    </div>
  );
}
