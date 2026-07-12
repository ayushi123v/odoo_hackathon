import React from 'react';
import { ShieldCheck, HardDrive, AlertOctagon, Timer, BarChart3 } from 'lucide-react';

export default function DshboardScreen() {
  const cards = [
    { title: "Total Registered Assets", value: "348 Items", desc: "Hardware + Software Licenses", icon: <HardDrive className="w-5 h-5 text-blue-500" />, bg: "bg-blue-50" },
    { title: "Active Allocations", value: "194 Users", desc: "94% utilization efficiency", icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />, bg: "bg-emerald-50" },
    { title: "Pending Maintenance Tasks", value: "8 Tickets", desc: "3 critical items flag", icon: <AlertOctagon className="w-5 h-5 text-rose-500" />, bg: "bg-rose-50" },
    { title: "Avg Resolution Time", value: "3.2 Hours", desc: "Fast service response rate", icon: <Timer className="w-5 h-5 text-amber-500" />, bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Today's Overview</h1>
          <p className="text-slate-500 mt-2">Snapshot of asset availability, booking activity, and upcoming returns.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl border border-slate-200/70 px-5 py-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-slate-500">Available</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-4">128</h2>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/70 px-5 py-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-slate-500">Allocated</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-4">76</h2>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/70 px-5 py-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-slate-500">Available</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-4">4</h2>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/70 px-5 py-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-slate-500">Active Bookings</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-4">9</h2>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/70 px-5 py-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-slate-500">Pending Transfers</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-4">3</h2>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/70 px-5 py-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-slate-500">Upcoming Returns</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-4">12</h2>
        </div>
      </div>

      <div className="bg-rose-100 border border-rose-200 text-rose-700 rounded-3xl px-6 py-4 font-semibold">
        3 assets overdue for return - flagged for follow-up
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button className="rounded-2xl border border-slate-300 bg-white py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition">+ Register Asset</button>
          <button className="rounded-2xl border border-slate-300 bg-white py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition">Book Resource</button>
          <button className="rounded-2xl border border-slate-300 bg-white py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition">Raise Requests</button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/70 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <p>Laptop AF-0114 - allocated to Priya Shah - IT dept</p>
          <p>Room B2 - booking confirmed - 2:00 to 3:00 PM</p>
          <p>Projector AF-0062 - maintenance resolved</p>
        </div>
      </div>
    </div>
  );
}