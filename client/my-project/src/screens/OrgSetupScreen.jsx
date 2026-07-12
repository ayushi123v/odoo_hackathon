import React, { useState } from 'react';
import { Plus, CheckCircle2, Circle } from 'lucide-react';

export default function OrgSetupScreen() {
  const [activeTab, setActiveTab] = useState('departments');
  const tabs = [
    { id: 'departments', label: 'Departments' },
    { id: 'categories', label: 'Categories' },
    { id: 'employee', label: 'Employee' },
  ];

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Organization setup</h1>
        <p className="text-slate-500 mt-1">Admin only screen to manage departments, categories, and employee groups.</p>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-2xl border px-4 py-2 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? 'bg-odoo-purple text-white border-odoo-purple'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-700">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Head</th>
                <th className="px-4 py-3 font-semibold">Parent Dept</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <td className="px-4 py-4">Engineering</td>
                <td className="px-4 py-4">Aditi Rao</td>
                <td className="px-4 py-4">—</td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Active
                  </span>
                </td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="px-4 py-4">Facilities</td>
                <td className="px-4 py-4">Rohan Mehta</td>
                <td className="px-4 py-4">—</td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Active
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-4">Field ops (east)</td>
                <td className="px-4 py-4">Sana Iqbal</td>
                <td className="px-4 py-4">Field Ops</td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    <Circle className="w-3.5 h-3.5" /> Inactive
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-4 text-sm text-slate-500">
          Editing a department here also drives the picklist in Screen 4 &amp; 5.
        </div>
      </div>
    </div>
  );
}