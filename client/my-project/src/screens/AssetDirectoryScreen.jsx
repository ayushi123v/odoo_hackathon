import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Asset Directory</h1>
          <p className="text-slate-500 mt-1">Search active assets, categories, status and locations.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2.5 bg-odoo-purple hover:bg-odoo-dark text-white font-semibold text-sm rounded-xl shadow-sm transition-all">
          <Plus className="w-4 h-4" /> Register Asset
        </button>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-full border border-slate-200 flex-1 max-w-2xl">
            <Search className="w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search by tag, serial, or QR code..." className="bg-transparent text-sm outline-none w-full" />
          </div>
          <button onClick={() => setIsModalOpen(true)} className="hidden md:inline-flex items-center gap-2 px-4 py-2 border border-slate-200 text-sm font-medium text-slate-600 rounded-xl hover:bg-slate-50 transition">
            <Plus className="w-4 h-4" /> Register Asset
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">Category</button>
          <button className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">Status</button>
          <button className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">Department</button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th className="px-4 py-4">Tag</th>
              <th className="px-4 py-4">Name</th>
              <th className="px-4 py-4">Category</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Location</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
            {assets.map((ast) => (
              <tr key={ast.id} className="hover:bg-slate-50/80">
                <td className="px-4 py-4 font-semibold text-slate-900">{ast.id}</td>
                <td className="px-4 py-4 font-semibold text-slate-800">{ast.name}</td>
                <td className="px-4 py-4 text-slate-700">{ast.type}</td>
                <td className="px-4 py-4 text-slate-700">{ast.status}</td>
                <td className="px-4 py-4 text-slate-700">{ast.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register Asset">
        <form onSubmit={handleAddAsset} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Asset Name</label>
            <input type="text" required value={newAsset.name} onChange={(e) => setNewAsset({...newAsset, name: e.target.value})} className="w-full px-4 py-2 border rounded-xl mt-1 outline-none focus:border-odoo-purple text-sm" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
              <input type="text" required value={newAsset.type} onChange={(e) => setNewAsset({...newAsset, type: e.target.value})} className="w-full px-4 py-2 border rounded-xl mt-1 outline-none focus:border-odoo-purple text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Status</label>
              <input type="text" required value={newAsset.status || 'Available'} onChange={(e) => setNewAsset({...newAsset, status: e.target.value})} className="w-full px-4 py-2 border rounded-xl mt-1 outline-none focus:border-odoo-purple text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Serial / Tag</label>
              <input type="text" required value={newAsset.serial} onChange={(e) => setNewAsset({...newAsset, serial: e.target.value})} className="w-full px-4 py-2 border rounded-xl mt-1 outline-none focus:border-odoo-purple text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Location</label>
              <input type="text" required value={newAsset.owner} onChange={(e) => setNewAsset({...newAsset, owner: e.target.value})} className="w-full px-4 py-2 border rounded-xl mt-1 outline-none focus:border-odoo-purple text-sm" />
            </div>
          </div>
          <button type="submit" className="w-full bg-odoo-purple text-white py-2.5 rounded-xl font-bold mt-4">Save Asset</button>
        </form>
      </Modal>
    </div>
  );
}