import React, { useState } from 'react';
import { Mail } from 'lucide-react';

export default function ForgotPasswordScreen({ onSendReset, onBackToLogin }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSendReset(email);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Forgot Password</p>
          <h1 className="text-2xl font-bold text-slate-900 mt-3">Reset your password</h1>
          <p className="text-sm text-slate-500 mt-2">Enter your email and we'll send password reset instructions.</p>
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

          <button type="submit" className="w-full bg-odoo-purple hover:bg-odoo-dark text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg hover:shadow-indigo-500/10">
            Send Reset Link
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          Remembered your password?{' '}
          <button onClick={onBackToLogin} className="font-semibold text-slate-900 hover:text-odoo-purple">
            Back to login
          </button>
        </div>
      </div>
    </div>
  );
}
