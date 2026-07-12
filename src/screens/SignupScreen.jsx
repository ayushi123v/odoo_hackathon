import React, { useState } from 'react';
import { User, Mail, KeyRound } from 'lucide-react';

export default function SignupScreen({ onSignup, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignup(name, email, password);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Create account</p>
          <h1 className="text-2xl font-bold text-slate-900 mt-3">Sign up for AssetFlow</h1>
          <p className="text-sm text-slate-500 mt-2">Create your employee account, admin roles assigned later.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Full Name</label>
            <div className="bg-slate-50 rounded-2xl border border-slate-200 px-4 py-3">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-transparent outline-none w-full text-sm text-slate-900"
                  placeholder="Jane Doe"
                />
              </div>
            </div>
          </div>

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
                  placeholder="Create a password"
                />
              </div>
            </div>
          </div>

          <button type="submit" className="w-full bg-odoo-purple hover:bg-odoo-dark text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg hover:shadow-indigo-500/10">
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <button onClick={onSwitchToLogin} className="font-semibold text-slate-900 hover:text-odoo-purple">
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
}
