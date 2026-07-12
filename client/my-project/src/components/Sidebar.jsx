import React from 'react';
import { 
  LayoutDashboard, Users, FileText, Settings, ShieldAlert, 
  Wrench, Bell, CheckSquare, Calendar, Building, LogOut 
} from 'lucide-react';

export default function Sidebar({ activeScreen, setActiveScreen, role, onLogout }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'orgSetup', label: 'Organization setup', icon: <Settings className="w-5 h-5" />, roles: ['admin'] },
    { id: 'assets', label: 'Assets', icon: <Building className="w-5 h-5" /> },
    { id: 'allocations', label: 'Allocation & Transfer', icon: <Users className="w-5 h-5" /> },
    { id: 'bookings', label: 'Resource Booking', icon: <Calendar className="w-5 h-5" /> },
    { id: 'maintenance', label: 'Maintenance', icon: <Wrench className="w-5 h-5" /> },
    { id: 'audit', label: 'Audit', icon: <CheckSquare className="w-5 h-5" />, roles: ['admin', 'auditor'] },
    { id: 'reports', label: 'Reports', icon: <FileText className="w-5 h-5" />, roles: ['admin', 'auditor'] },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 bg-[#2C2C35] text-white flex flex-col justify-between h-screen sticky top-0">
      <div>
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-700/50">
          <div className="flex items-center gap-2 font-bold text-lg">
            <span className="bg-odoo-purple px-2 py-1 rounded text-xs font-black uppercase">Odoo</span>
            <span>Assets</span>
          </div>
        </div>

        <nav className="mt-6 px-3 space-y-1">
          {menuItems.map((item) => {
            if (item.roles && !item.roles.includes(role)) return null;
            return (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  activeScreen === item.id 
                    ? 'bg-odoo-purple text-white shadow-md' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-700/50 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-odoo-purple flex items-center justify-center font-bold text-white text-xs">
            {role[0].toUpperCase()}
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{role} View</p>
            <p className="text-xs font-semibold text-white">Active Session</p>
          </div>
        </div>
        <button onClick={onLogout} className="flex items-center gap-2 w-full text-slate-400 hover:text-rose-400 text-xs font-bold py-2 px-3 rounded-lg hover:bg-slate-800 transition-colors">
          <LogOut className="w-4 h-4" /> Log Out
        </button>
      </div>
    </aside>
  );
}