import React from 'react';
import { Save, Building2, Globe, ShieldCheck } from 'lucide-react';

export default function OrgSetupScreen() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Organization Profile</h1>
        <p className="text-slate-500 mt-1">Configure company details and global asset control variables.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
        <div className="flex gap-4 items-center border-b pb-4">
          <Building2 className="w-6 h-6 text-odoo-purple" />
          <h3 className="text-lg font-bold text-slate-800">Primary Company Information</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Legal Entity Name</label>
            <input type="text" defaultValue="Odoo Labs Global Ltd" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Primary Domain</label>
            <input type="text" defaultValue="https://odoolabs.co" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" />
          </div>
        </div>

        <div className="flex gap-4 items-center border-b pb-4 pt-6">
          <ShieldCheck className="w-6 h-6 text-emerald-500" />
          <h3 className="text-lg font-bold text-slate-800">Governance Settings</h3>
        </div>

        <div className="space-y-4">
          <label className="flex items-center gap-3">
            <input type="checkbox" defaultChecked className="rounded border-slate-300 text-odoo-purple focus:ring-odoo-purple" />
            <span className="text-sm text-slate-600">Enable automatic physical tag mapping on checkout (Mandatory verification)</span>
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" defaultChecked className="rounded border-slate-300 text-odoo-purple focus:ring-odoo-purple" />
            <span className="text-sm text-slate-600">Force immediate maintenance alerts on failed asset self-audits</span>
          </label>
        </div>

        <button className="flex items-center gap-2 px-5 py-2.5 bg-odoo-purple hover:bg-odoo-dark text-white font-bold text-sm rounded-xl transition-all shadow-md">
          <Save className="w-4 h-4" /> Save Configuration
        </button>
      </div>
    </div>
  );
}