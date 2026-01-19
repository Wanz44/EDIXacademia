
import React, { useState } from 'react';
import { AppTab, User } from './types';
import LandingView from './components/LandingView';
import MCDView from './components/MCDView';
import LogicView from './components/LogicView';
import StackView from './components/StackView';
import APIView from './components/APIView';
import GeminiAssistant from './components/GeminiAssistant';
import FormationView from './components/FormationView';
import AdminDashboardView from './components/AdminDashboardView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const handleEnterPlatform = (email?: string) => {
    const isAdmin = email === 'adonailutonadio@gmail.com';
    setUser({
      email: email || 'guest@example.com',
      role: isAdmin ? 'SUPREME_ADMIN' : 'USER'
    });
    setActiveTab(isAdmin ? AppTab.ADMIN : AppTab.MCD);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab(AppTab.HOME);
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME: return <LandingView onLogin={(email) => handleEnterPlatform(email)} onExplore={() => handleEnterPlatform()} />;
      case AppTab.MCD: return <MCDView />;
      case AppTab.LOGIC: return <LogicView />;
      case AppTab.STACK: return <StackView />;
      case AppTab.API: return <APIView />;
      case AppTab.ASSISTANT: return <GeminiAssistant />;
      case AppTab.FORMATION: return <FormationView />;
      case AppTab.ADMIN: return <AdminDashboardView />;
      default: return <LandingView onLogin={(email) => handleEnterPlatform(email)} onExplore={() => handleEnterPlatform()} />;
    }
  };

  const isAuthenticated = !!user;
  const isSupremeAdmin = user?.role === 'SUPREME_ADMIN';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Global Top Navigation Bar */}
      <header className="sticky top-0 z-[100] w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo area */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => setActiveTab(AppTab.HOME)}
            >
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform">
                <i className="fas fa-graduation-cap text-white text-xl"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-black text-xl tracking-tighter uppercase">
                  EDIX <span className="text-indigo-400">Academia</span>
                </span>
                <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Ecosystem</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-800/50 p-1 rounded-2xl border border-slate-700">
              <HeaderNavItem 
                active={activeTab === AppTab.HOME} 
                onClick={() => setActiveTab(AppTab.HOME)} 
                icon="fa-home" 
                label="Accueil" 
              />
              
              <HeaderNavItem 
                active={activeTab === AppTab.FORMATION} 
                onClick={() => setActiveTab(AppTab.FORMATION)} 
                icon="fa-user-graduate" 
                label="Formation" 
              />
              
              {isSupremeAdmin && (
                 <HeaderNavItem 
                    active={activeTab === AppTab.ADMIN} 
                    onClick={() => setActiveTab(AppTab.ADMIN)} 
                    icon="fa-crown" 
                    label="Admin Suprême" 
                  />
              )}

              {isAuthenticated && (
                <>
                  <HeaderNavItem 
                    active={activeTab === AppTab.MCD} 
                    onClick={() => setActiveTab(AppTab.MCD)} 
                    icon="fa-database" 
                    label="Données" 
                  />
                  <HeaderNavItem 
                    active={activeTab === AppTab.LOGIC} 
                    onClick={() => setActiveTab(AppTab.LOGIC)} 
                    icon="fa-calculator" 
                    label="Logique" 
                  />
                  <HeaderNavItem 
                    active={activeTab === AppTab.STACK} 
                    onClick={() => setActiveTab(AppTab.STACK)} 
                    icon="fa-layer-group" 
                    label="Techno" 
                  />
                  <HeaderNavItem 
                    active={activeTab === AppTab.API} 
                    onClick={() => setActiveTab(AppTab.API)} 
                    icon="fa-network-wired" 
                    label="API" 
                  />
                  <HeaderNavItem 
                    active={activeTab === AppTab.ASSISTANT} 
                    onClick={() => setActiveTab(AppTab.ASSISTANT)} 
                    icon="fa-robot" 
                    label="Assistant IA" 
                  />
                </>
              )}
            </nav>

            {/* Status & Actions */}
            <div className="hidden md:flex items-center gap-6">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 mr-2 text-right">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-indigo-400 font-black uppercase tracking-widest leading-none">
                        {isSupremeAdmin ? 'Admin Suprême' : 'Utilisateur'}
                      </span>
                      <span className="text-[9px] text-slate-500 font-medium truncate max-w-[120px]">
                        {user.email}
                      </span>
                    </div>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="text-slate-400 hover:text-white text-sm font-bold flex items-center gap-2 group"
                  >
                    <i className="fas fa-sign-out-alt group-hover:translate-x-1 transition-transform"></i>
                    Quitter
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setActiveTab(AppTab.HOME)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
                >
                  Connexion
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-400 hover:text-white p-2"
              >
                <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-t border-slate-800 p-4 animate-slideDown max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col gap-2">
              <MobileNavItem active={activeTab === AppTab.HOME} onClick={() => {setActiveTab(AppTab.HOME); setIsMenuOpen(false);}} icon="fa-home" label="Accueil" />
              
              <MobileNavItem active={activeTab === AppTab.FORMATION} onClick={() => {setActiveTab(AppTab.FORMATION); setIsMenuOpen(false);}} icon="fa-user-graduate" label="Formation" />

              {isSupremeAdmin && (
                <MobileNavItem active={activeTab === AppTab.ADMIN} onClick={() => {setActiveTab(AppTab.ADMIN); setIsMenuOpen(false);}} icon="fa-crown" label="Admin Suprême" />
              )}

              {isAuthenticated && (
                <>
                  <MobileNavItem active={activeTab === AppTab.MCD} onClick={() => {setActiveTab(AppTab.MCD); setIsMenuOpen(false);}} icon="fa-database" label="Données" />
                  <MobileNavItem active={activeTab === AppTab.LOGIC} onClick={() => {setActiveTab(AppTab.LOGIC); setIsMenuOpen(false);}} icon="fa-calculator" label="Logique Métier" />
                  <MobileNavItem active={activeTab === AppTab.STACK} onClick={() => {setActiveTab(AppTab.STACK); setIsMenuOpen(false);}} icon="fa-layer-group" label="Stack Technique" />
                  <MobileNavItem active={activeTab === AppTab.API} onClick={() => {setActiveTab(AppTab.API); setIsMenuOpen(false);}} icon="fa-network-wired" label="Endpoints API" />
                  <MobileNavItem active={activeTab === AppTab.ASSISTANT} onClick={() => {setActiveTab(AppTab.ASSISTANT); setIsMenuOpen(false);}} icon="fa-robot" label="Assistant IA" />
                </>
              )}
              
              <hr className="border-slate-800 my-2" />
              {isAuthenticated ? (
                <button 
                  onClick={() => {handleLogout(); setIsMenuOpen(false);}}
                  className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold"
                >
                  Se déconnecter
                </button>
              ) : (
                <button 
                  onClick={() => {setActiveTab(AppTab.HOME); setIsMenuOpen(false);}}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold"
                >
                  Connexion
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className={`flex-1 ${activeTab === AppTab.HOME ? '' : 'bg-slate-50'}`}>
        <div className={`mx-auto ${activeTab === AppTab.HOME ? '' : 'max-w-7xl px-4 py-8 md:px-8 md:py-12'}`}>
          {renderContent()}
        </div>
      </main>

      {/* Simplified Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[11px] font-medium uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <i className="fas fa-code text-indigo-500"></i>
            <span>Architecture v2.5.0-Stable</span>
          </div>
          <div>© 2025 EDIX Software. Tous droits réservés.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

interface NavItemProps {
  active: boolean;
  onClick: () => void;
  icon: string;
  label: string;
}

const HeaderNavItem: React.FC<NavItemProps> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 px-5 py-2.5 rounded-xl transition-all relative group ${
      active 
        ? 'bg-slate-700 text-white shadow-sm' 
        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/30'
    }`}
  >
    <i className={`fas ${icon} text-sm ${active ? 'text-indigo-400' : 'text-slate-50 group-hover:text-indigo-400'} transition-colors`}></i>
    <span className="font-bold text-xs">{label}</span>
    {active && (
      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-500 rounded-full"></span>
    )}
  </button>
);

const MobileNavItem: React.FC<NavItemProps> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
      active 
        ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' 
        : 'text-slate-400 hover:bg-slate-800'
    }`}
  >
    <i className={`fas ${icon} w-5 text-center`}></i>
    <span className="font-bold text-sm">{label}</span>
  </button>
);

export default App;
