import React, { useState } from 'react';
import { KeyRound, Mail } from 'lucide-react';

export default function LoginScreen({ onLogin, onSwitchToSignup, onSwitchToForgot }) {
  const [email, setEmail] = useState('admin@odoo-hackathon.com');
  const [password, setPassword] = useState('admin123');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">AssetFlow - login</p>
        </div>

        <div className="flex flex-col items-center gap-5 mb-6">
          <div className="flex items-center justify-center w-24 h-24 rounded-full border border-slate-200 bg-slate-50 text-3xl font-black text-slate-700">
            AF
          </div>
          <div className="text-center">
            <h1 className="text-xl font-bold text-slate-900">Welcome back</h1>
            <p className="text-sm text-slate-500 mt-1">Sign in to continue managing assets.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
            <div className="bg-slate-50 rounded-2xl border border-slate-200 px-4 py-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent outline-none w-full text-sm text-slate-900"
                  placeholder="name@company.com"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Password</label>
            <div className="bg-slate-50 rounded-2xl border border-slate-200 px-4 py-3">
              <div className="flex items-center gap-3">
                <KeyRound className="w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-transparent outline-none w-full text-sm text-slate-900"
                  placeholder="************"
                />
              </div>
            </div>
            <div className="text-right">
              <button type="button" onClick={onSwitchToForgot} className="text-sm font-medium text-slate-500 hover:text-slate-700">
                Forgot password
              </button>
            </div>
          </div>

          <button type="submit" className="w-full bg-odoo-purple hover:bg-odoo-dark text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg hover:shadow-indigo-500/10">
            Sign In to Dashboard
          </button>
        </form>

        <div className="my-6 border-t border-slate-200"></div>

        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-900">New here?</p>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-600">
            Sign up creates an employee account. Admin roles assigned later.
          </div>
          <button type="button" onClick={onSwitchToSignup} className="w-full border border-slate-200 text-slate-900 font-semibold py-3 rounded-2xl hover:bg-slate-100 transition">
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}