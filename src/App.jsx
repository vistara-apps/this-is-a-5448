import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { AppShell } from './components/AppShell';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { DataManagement } from './pages/DataManagement';
import { Marketplace } from './pages/Marketplace';
import { Earnings } from './pages/Earnings';

function AppContent() {
  const { state } = useAppContext();

  // Show onboarding if user hasn't completed it
  if (!state.user.isOnboarded) {
    return <Onboarding />;
  }

  const renderCurrentView = () => {
    switch (state.currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'data':
        return <DataManagement />;
      case 'marketplace':
        return <Marketplace />;
      case 'earnings':
        return <Earnings />;
      case 'privacy':
        return (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Privacy Settings</h2>
            <p className="text-text-secondary">Privacy controls coming soon...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Settings</h2>
            <p className="text-text-secondary">Account settings coming soon...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell>
      {renderCurrentView()}
    </AppShell>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;