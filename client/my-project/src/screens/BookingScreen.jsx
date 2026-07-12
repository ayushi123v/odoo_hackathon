import React, { useState } from 'react';

export default function BookingScreen() {
  const [resource, setResource] = useState('Conference room B2 - Tue, 7 Jul');
  const [slot, setSlot] = useState('9:00');
  const [note, setNote] = useState('Booked - Procurement Team - 9 to 10');

  const schedule = [
    { time: '9:00', status: 'booked', detail: 'Booked - Procurement Team - 9 to 10' },
    { time: '10:00', status: 'conflict', detail: 'Requested 9:30 to 10:30 - conflict - slot unavailable' },
    { time: '11:00', status: 'free', detail: '' },
    { time: '12:00', status: 'free', detail: '' },
    { time: '13:00', status: 'free', detail: '' },
  ];

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Resource Booking</h1>
        <p className="text-slate-500 mt-1">Reserve shared resources and review booking status before you submit.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Resource</label>
            <input
              value={resource}
              onChange={(e) => setResource(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Time slot</label>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
              >
                <option value="9:00">9:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="12:00">12:00</option>
                <option value="13:00">13:00</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Booking note</label>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add booking note..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
              />
            </div>
          </div>

          <button className="w-full rounded-2xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition">
            Book slot
          </button>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Current selection</p>
            <p className="mt-2">{resource}</p>
            <p>{slot} slot</p>
            <p>{note || 'No note provided'}</p>
          </div>
        </section>

        <section className="space-y-4">
          {schedule.map((item) => (
            <div
              key={item.time}
              className={`rounded-3xl p-5 text-sm ${
                item.status === 'booked'
                  ? 'bg-slate-900 text-white'
                  : item.status === 'conflict'
                  ? 'border border-rose-200 bg-rose-50 text-rose-700'
                  : 'border border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between font-semibold">
                <span>{item.time}</span>
                <span className="uppercase text-[10px] tracking-[0.25em]">
                  {item.status === 'booked' ? 'Booked' : item.status === 'conflict' ? 'Conflict' : 'Available'}
                </span>
              </div>
              <p className="mt-2 text-sm">{item.detail || 'Available for booking'}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
