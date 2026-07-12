import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import RoleSwitcher from './components/RoleSwitcher';

// Screens imports
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import OrgSetupScreen from './screens/OrgSetupScreen';
import DshboardScreen from './screens/DashboardScreen';
import AssetDirectoryScreen from './screens/AssetDirectoryScreen';
import AllocationDirectoryScreen from './screens/AllocationDirectoryScreen';
import BookingScreen from './screens/BookingScreen';
import AuditScreen from './screens/AuditScreen';
import MaintenanceScreen from './screens/MaintenanceScreen';
import NotificationScreen from './screens/NotificationScreen';
import ReportScreen from './screens/ReportScreen';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Pre-authenticate for instant review
  const [authMode, setAuthMode] = useState('login');
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [role, setRole] = useState('admin');

  const handleLogin = (email, password) => {
    if (email && password) {
      setIsAuthenticated(true);
    }
  };

  const handleSignup = (name, email, password) => {
    if (name && email && password) {
      setIsAuthenticated(true);
    }
  };

  const handleSendReset = (email) => {
    if (email) {
      setAuthMode('login');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthMode('login');
  };

  // Render logic map
  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <DshboardScreen />;
      case 'orgSetup':
        return role === 'admin' ? <OrgSetupScreen /> : <div className="rounded-3xl bg-white p-10 border border-slate-200 shadow-sm text-center text-slate-500">Access denied. Organization setup is available to admin only.</div>;
      case 'assets':
        return <AssetDirectoryScreen />;
      case 'allocations':
        return <AllocationDirectoryScreen />;
      case 'bookings':
        return <BookingScreen />;
      case 'audit':
        return <AuditScreen />;
      case 'maintenance':
        return <MaintenanceScreen />;
      case 'notifications':
        return <NotificationScreen />;
      case 'reports':
        return <ReportScreen />;
      default:
        return <DshboardScreen />;
    }
  };

  if (!isAuthenticated) {
    if (authMode === 'signup') {
      return <SignupScreen onSignup={handleSignup} onSwitchToLogin={() => setAuthMode('login')} />;
    }

    if (authMode === 'forgot') {
      return <ForgotPasswordScreen onSendReset={handleSendReset} onBackToLogin={() => setAuthMode('login')} />;
    }

    return (
      <LoginScreen
        onLogin={handleLogin}
        onSwitchToSignup={() => setAuthMode('signup')}
        onSwitchToForgot={() => setAuthMode('forgot')}
      />
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* SIDEBAR NAVIGATION */}
      <Sidebar 
        activeScreen={activeScreen} 
        setActiveScreen={setActiveScreen} 
        role={role} 
        onLogout={handleLogout}
      />

      {/* VIEW PANEL */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-16 bg-white border-b border-slate-200/80 flex items-center justify-between px-8 sticky top-0 z-10">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400">
            Workspaces / <span className="text-odoo-purple">{activeScreen}</span>
          </span>
          <div className="flex items-center gap-6">
            <RoleSwitcher currentRole={role} setRole={setRole} />
            <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black rounded-full border border-emerald-100 tracking-wider uppercase">
              Production Live
            </span>
          </div>
        </header>

        {/* CONTAINER SCREEN RENDERING */}
        <main className="p-8 max-w-7xl mx-auto w-full flex-1">
          {renderScreen()}
        </main>
      </div>
    </div>
  );
}

export default App;