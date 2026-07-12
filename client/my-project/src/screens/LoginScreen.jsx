import React, { useState } from 'react';
import { KeyRound, Mail } from 'lucide-react';

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('admin@odoo-hackathon.com');
  const [password, setPassword] = useState('admin123');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <div className="inline-block bg-odoo-purple text-white font-black text-2xl px-4 py-2 rounded-2xl mb-4">
            Odoo Asset Flow
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
          <p className="text-slate-500 text-sm mt-1">Access asset workspace credentials.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
            <div className="flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200">
              <Mail className="w-5 h-5 text-slate-400" />
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="bg-transparent outline-none w-full text-sm" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Password</label>
            <div className="flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200">
              <KeyRound className="w-5 h-5 text-slate-400" />
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="bg-transparent outline-none w-full text-sm" 
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-odoo-purple hover:bg-odoo-dark text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/10">
            Sign In to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}