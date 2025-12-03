import React, { useState } from 'react';
import { LayoutDashboard, PlusCircle, ScanLine, BarChart3, Hexagon } from 'lucide-react';
import Dashboard from './components/Dashboard';
import MintProduct from './components/MintProduct';
import Verifier from './components/Verifier';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');

  const navItems = [
    { id: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'MINT', label: 'Mint Asset', icon: PlusCircle },
    { id: 'VERIFY', label: 'Verifier', icon: ScanLine },
    { id: 'ANALYTICS', label: 'Analytics', icon: BarChart3 },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard />;
      case 'MINT':
        return <MintProduct onSuccess={() => setCurrentView('DASHBOARD')} />;
      case 'VERIFY':
        return <Verifier />;
      case 'ANALYTICS':
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500">
            <BarChart3 className="w-16 h-16 mb-4 opacity-50" />
            <h3 className="text-xl font-medium">Analytics Module</h3>
            <p>Advanced supply chain metrics coming soon.</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0f172a] text-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-[#0f172a] border-r border-slate-800 flex-shrink-0 flex flex-col">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
          <Hexagon className="w-8 h-8 text-indigo-500 flex-shrink-0" />
          <span className="ml-3 font-bold text-xl hidden lg:block tracking-tight">Brandchain</span>
        </div>

        <nav className="flex-1 py-6 space-y-2 px-2 lg:px-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as ViewState)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative
                ${currentView === item.id 
                  ? 'bg-indigo-600/10 text-indigo-400' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
            >
              <item.icon className={`w-6 h-6 ${currentView === item.id ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
              <span className={`hidden lg:block font-medium ${currentView === item.id ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
              {currentView === item.id && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r-full"></div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-900 rounded-lg p-3 hidden lg:block">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold">
                AB
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium text-white">Admin Brand</div>
                <div className="text-xs text-slate-500 truncate">0x4a...3b9c</div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header - Mobile Only mostly */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-4 lg:hidden bg-[#0f172a] z-10">
           <div className="flex items-center gap-2">
             <Hexagon className="w-6 h-6 text-indigo-500" />
             <span className="font-bold">Brandchain</span>
           </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
           {/* Background Grid Pattern */}
           <div className="absolute inset-0 pointer-events-none opacity-5" 
                style={{ 
                  backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', 
                  backgroundSize: '24px 24px' 
                }}>
           </div>
           
           <div className="relative z-0 max-w-6xl mx-auto">
             <div className="mb-8 flex items-center justify-between">
               <div>
                  <h1 className="text-2xl font-bold text-white">
                    {navItems.find(n => n.id === currentView)?.label}
                  </h1>
                  <p className="text-slate-400 text-sm mt-1">
                    {currentView === 'DASHBOARD' && 'Real-time overview of asset distribution.'}
                    {currentView === 'MINT' && 'Tokenize physical inventory to the blockchain.'}
                    {currentView === 'VERIFY' && 'Consumer-facing verification portal.'}
                  </p>
               </div>
               {currentView === 'DASHBOARD' && (
                  <div className="hidden md:flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    NODE_ACTIVE: US-EAST-1
                  </div>
               )}
             </div>
             
             {renderContent()}
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;