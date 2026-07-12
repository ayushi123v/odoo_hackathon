import React, { useState } from 'react';
import { Search, Plus, Filter, HardDrive, Smartphone, Monitor } from 'lucide-react';
import Modal from '../components/Modal';

export default function AssetDirectoryScreen() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assets, setAssets] = useState([
    { id: "AST-2032", name: "Apple Macbook Pro M3 Max", type: "Hardware", serial: "SN-9382103982", status: "Allocated", owner: "Raman Sharma" },
    { id: "AST-8493", name: "Dell PowerEdge Server R740", type: "Infrastructure", serial: "SN-0298374983", status: "Operational", owner: "System Rack A" },
    { id: "AST-1049", name: "Odoo Enterprise User License", type: "License", serial: "LIC-ODOO-ENTERPRISE-50", status: "Active", owner: "HR Global Team" },
  ]);

  const [newAsset, setNewAsset] = useState({ name: '', type: 'Hardware', serial: '', owner: '' });

  const handleAddAsset = (e) => {
    e.preventDefault();
    const id = `AST-${Math.floor(1000 + Math.random() * 9000)}`;
    setAssets([...assets, { ...newAsset, id, status: 'Operational' }]);
    setIsModalOpen(false);
    setNewAsset({ name: '', type: 'Hardware', serial: '', owner: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Asset Directory</h1>
          <p className="text-slate-500 mt-1">Live physical registry and dynamic license storage control.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2.5 bg-odoo-purple hover:bg-odoo-dark text-white font-semibold text-sm rounded-xl shadow-sm transition-all">
          <Plus className="w-4 h-4" /> Register New Asset
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-xl border border-slate-200 flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search key name, serial identifier..." className="bg-transparent text-sm outline-none w-full" />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-sm font-medium text-slate-600 rounded-xl hover:bg-slate-50">
          <Filter className="w-4 h-4" /> Filter Categories
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse animate-fade-in">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th className="p-4 pl-6">ID</th>
              <th className="p-4">Asset Details</th>
              <th className="p-4">Type</th>
              <th className="p-4">Serial / License Key</th>
              <th className="p-4">Assigned Location</th>
              <th className="p-4 pr-6">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
            {assets.map((ast) => (
              <tr key={ast.id} className="hover:bg-slate-50/50">
                <td className="p-4 pl-6 font-semibold text-slate-900">{ast.id}</td>
                <td className="p-4 font-bold text-slate-800">{ast.name}</td>
                <td className="p-4">{ast.type}</td>
                <td className="p-4 text-slate-400 font-mono text-xs">{ast.serial}</td>
                <td className="p-4 text-slate-700 font-semibold">{ast.owner}</td>
                <td className="p-4 pr-6">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    ast.status === 'Allocated' ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    {ast.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register Enterprise Asset">
        <form onSubmit={handleAddAsset} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Asset Name</label>
            <input type="text" required value={newAsset.name} onChange={(e) => setNewAsset({...newAsset, name: e.target.value})} className="w-full px-4 py-2 border rounded-xl mt-1 outline-none focus:border-odoo-purple text-sm" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Type</label>
            <select value={newAsset.type} onChange={(e) => setNewAsset({...newAsset, type: e.target.value})} className="w-full px-4 py-2 border rounded-xl mt-1 outline-none focus:border-odoo-purple text-sm bg-white">
              <option>Hardware</option>
              <option>Infrastructure</option>
              <option>License</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Serial Number</label>
            <input type="text" required value={newAsset.serial} onChange={(e) => setNewAsset({...newAsset, serial: e.target.value})} className="w-full px-4 py-2 border rounded-xl mt-1 outline-none focus:border-odoo-purple text-sm" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Default Custodian</label>
            <input type="text" required value={newAsset.owner} onChange={(e) => setNewAsset({...newAsset, owner: e.target.value})} className="w-full px-4 py-2 border rounded-xl mt-1 outline-none focus:border-odoo-purple text-sm" />
          </div>
          <button type="submit" className="w-full bg-odoo-purple text-white py-2.5 rounded-xl font-bold mt-4">Save Asset Record</button>
        </form>
      </Modal>
    </div>
  );
}