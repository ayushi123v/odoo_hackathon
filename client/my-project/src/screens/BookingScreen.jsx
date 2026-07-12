import React from 'react';
import { CalendarCheck, ShieldCheck } from 'lucide-react';

export default function BookingScreen() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Shared Asset Bookings</h1>
        <p className="text-slate-500 mt-1">Reserve shared company resources, meeting assets, or project lab devices.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6 max-w-2xl">
        <h3 className="text-lg font-bold text-slate-800 border-b pb-4 flex items-center gap-2">
          <CalendarCheck className="w-5 h-5 text-odoo-purple" /> Create Resource Reservation
        </h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Select Asset</label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border rounded-lg text-sm">
                <option>Conference Room B - Projector Kit</option>
                <option>Odoo VR Testing Kit - MetaQuest</option>
                <option>Company Pool Vehicle - SUV</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Your Profile</label>
              <input type="text" placeholder="Dev Team Lead" className="w-full px-4 py-2.5 bg-slate-50 border rounded-lg text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Reservation Start</label>
              <input type="datetime-local" className="w-full px-4 py-2.5 bg-slate-50 border rounded-lg text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Reservation End</label>
              <input type="datetime-local" className="w-full px-4 py-2.5 bg-slate-50 border rounded-lg text-sm" />
            </div>
          </div>
        </div>

        <button className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-odoo-purple hover:bg-odoo-dark text-white font-bold text-sm rounded-xl shadow-md">
          Request Reservation Block
        </button>
      </div>
    </div>
  );
}