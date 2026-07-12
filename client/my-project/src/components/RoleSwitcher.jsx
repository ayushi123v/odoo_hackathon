import React from 'react';
import { Shield, User, Eye } from 'lucide-react';

export default function RoleSwitcher({ currentRole, setRole }) {
  const roles = [
    { id: 'admin', label: 'Admin Portal', icon: <Shield className="w-4 h-4" /> },
    { id: 'employee', label: 'Employee Portal', icon: <User className="w-4 h-4" /> },
    { id: 'auditor', label: 'Auditor View', icon: <Eye className="w-4 h-4" /> }
  ];

  return (
    <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
      {roles.map((r) => (
        <button
          key={r.id}
          onClick={() => setRole(r.id)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            currentRole === r.id 
              ? 'bg-odoo-purple text-white shadow' 
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {r.icon}
          {r.label}
        </button>
      ))}
    </div>
  );
}