import React from 'react';
import { 
  Leaf, 
  ShieldCheck, 
  Search, 
  Sun, 
  Moon, 
  Boxes, 
  MapPin, 
  FlaskConical, 
  QrCode, 
  Bot, 
  PlusCircle,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { UserRole } from '../../../shared/types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchTrace: (query: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  batchesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  searchQuery,
  setSearchQuery,
  onSearchTrace,
  darkMode,
  setDarkMode,
  batchesCount
}) => {
  const roles = [
    { id: 'farmer', name: 'Ramesh Patil', label: 'Farmer / Collector', icon: '🌱' },
    { id: 'lab_analyst', name: 'Dr. Ananya Sharma', label: 'Lab Phytochemist', icon: '🧪' },
    { id: 'processor', name: 'Vikas Verma', label: 'Agro-Processor', icon: '⚙️' },
    { id: 'manufacturer', name: 'AyurVeda Pharma Ltd', label: 'Manufacturer', icon: '🏭' },
    { id: 'consumer', name: 'Retail Consumer', label: 'Consumer Portal', icon: '🛍️' },
    { id: 'ayush_auditor', name: 'AYUSH Regulatory Auditor', label: 'AYUSH Inspector', icon: '⚖️' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchTrace(searchQuery.trim());
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-header shadow-sm transition-colors duration-200">
      {/* Top Heritage Ribbon */}
      <div className="bg-gradient-to-r from-[#1F5D42]/90 via-[#E67E22]/90 to-[#6C5CE7]/90 text-white text-xs py-1 px-4 text-center font-medium flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
          <span>Ayurvedic Pharmacopoeia of India (API) & National AYUSH Mission Standardized</span>
        </div>
        <div className="hidden md:flex items-center space-x-4 text-[11px] text-amber-100">
          <span>🔗 Block #1,048,294</span>
          <span>•</span>
          <span>🌿 SHA-256 Immutable Ledger</span>
          <span>•</span>
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-white font-semibold">100% Geo-Tagged</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div 
            id="brand-logo-btn"
            onClick={() => setActiveTab('landing')}
            className="flex items-center space-x-3 cursor-pointer group select-none"
          >
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1F5D42] to-[#4F8A5B] p-0.5 shadow-md group-hover:scale-105 transition-transform duration-200 flex items-center justify-center">
                <div className="w-full h-full bg-[#1F5D42] dark:bg-[#15241c] rounded-[14px] flex items-center justify-center relative overflow-hidden">
                  <Leaf className="w-6 h-6 text-emerald-300 group-hover:rotate-12 transition-transform duration-300" />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#E67E22] flex items-center justify-center text-[8px] text-white font-bold">
                    🔗
                  </div>
                </div>
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4A017]"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-['Outfit',sans-serif] text-xl font-extrabold tracking-tight text-[#1F5D42] dark:text-emerald-300">
                  AyurTrace
                </span>
                <span className="font-['Outfit',sans-serif] text-xl font-bold text-[#E67E22]">
                  Chain
                </span>
                <span className="text-[10px] uppercase tracking-wider font-bold bg-[#D4A017]/15 text-[#6B4F3A] dark:text-amber-300 border border-[#D4A017]/40 px-1.5 py-0.5 rounded-md ml-1">
                  v3.7
                </span>
              </div>
              <p className="text-[11px] text-[#6B6B63] dark:text-emerald-400/80 font-medium tracking-wide">
                Herb Geo-Traceability & AI Botanical Ledger
              </p>
            </div>
          </div>

          {/* Search Trace Input */}
          <div className="hidden lg:flex items-center flex-1 max-w-md mx-6">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                id="header-trace-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Trace Batch / QR (e.g. AT-ASH-2026-001)..."
                className="w-full pl-10 pr-24 py-2 text-xs rounded-full border border-white/80 dark:border-emerald-700/40 bg-white/60 dark:bg-emerald-950/40 backdrop-blur-md text-[#24332A] dark:text-emerald-100 placeholder-[#6B6B63] dark:placeholder-emerald-500/60 focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent transition-all shadow-inner"
              />
              <Search className="w-4 h-4 text-amber-800/60 dark:text-emerald-400 absolute left-3.5 top-2.5" />
              <button
                type="submit"
                id="header-trace-btn"
                className="absolute right-1 top-1 bottom-1 px-3 bg-gradient-to-r from-[#E67E22] to-[#F39C4A] hover:from-[#d35400] hover:to-[#E67E22] text-white text-[11px] font-semibold rounded-full shadow-sm flex items-center space-x-1 transition-all"
              >
                <span>Trace</span>
              </button>
            </form>
          </div>

          {/* Actions & Role Switcher */}
          <div className="flex items-center space-x-3">
            {/* Active Persona Dropdown */}
            <div className="relative group">
              <div 
                id="persona-selector-btn"
                className="flex items-center space-x-2 px-3 py-1.5 rounded-xl border border-white/80 dark:border-emerald-800/50 bg-white/50 dark:bg-emerald-900/30 hover:bg-white/80 backdrop-blur-md cursor-pointer transition-colors shadow-xs"
              >
                <div className="w-7 h-7 rounded-lg bg-[#1F5D42] text-white flex items-center justify-center text-xs shadow-inner">
                  {roles.find(r => r.id === userRole)?.icon || '🌿'}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-[11px] font-bold text-[#24332A] dark:text-emerald-200 leading-tight">
                    {roles.find(r => r.id === userRole)?.name}
                  </div>
                  <div className="text-[9px] text-[#E67E22] font-semibold">
                    {roles.find(r => r.id === userRole)?.label}
                  </div>
                </div>
              </div>

              {/* Persona Dropdown Menu */}
              <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl glass-panel shadow-2xl p-2 hidden group-hover:block transition-all z-50">
                <div className="text-[10px] uppercase font-bold text-[#6B6B63] dark:text-emerald-400 px-3 py-1 mb-1">
                  Switch Persona Role
                </div>
                {roles.map((r) => (
                  <button
                    key={r.id}
                    id={`role-btn-${r.id}`}
                    onClick={() => setUserRole(r.id as UserRole)}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-left text-xs transition-colors ${
                      userRole === r.id 
                        ? 'bg-[#1F5D42] text-white font-medium shadow-sm' 
                        : 'hover:bg-white/60 dark:hover:bg-emerald-900/40 text-[#24332A] dark:text-emerald-200'
                    }`}
                  >
                    <span className="text-base">{r.icon}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-xs">{r.name}</div>
                      <div className={`text-[10px] ${userRole === r.id ? 'text-emerald-200' : 'text-[#6B6B63] dark:text-emerald-400'}`}>
                        {r.label}
                      </div>
                    </div>
                    {userRole === r.id && <UserCheck className="w-4 h-4 text-emerald-300" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-white/70 dark:border-emerald-800/40 bg-white/50 dark:bg-emerald-950/50 backdrop-blur-md text-[#6B4F3A] dark:text-amber-300 hover:bg-white/80 dark:hover:bg-emerald-900/50 transition-colors shadow-xs"
              title={darkMode ? "Switch to Warm Light Theme" : "Switch to Ayurvedic Night Lab"}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-[#6B4F3A]" />}
            </button>

            {/* Register Batch CTA button */}
            <button
              id="header-register-herb-cta"
              onClick={() => setActiveTab('register')}
              className="hidden sm:flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#E67E22] to-[#F39C4A] hover:from-[#d35400] hover:to-[#E67E22] text-white font-bold text-xs shadow-md shadow-orange-500/20 hover:shadow-orange-500/35 hover:-translate-y-0.5 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Register Herb</span>
            </button>
          </div>
        </div>

        {/* Navigation Bar Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2 py-2 overflow-x-auto no-scrollbar border-t border-amber-900/5 dark:border-emerald-900/20">
          {[
            { id: 'landing', label: '🌿 Overview', badge: null },
            { id: 'dashboard', label: '📊 Dashboard', badge: batchesCount },
            { id: 'register', label: '🌱 Register Batch', badge: 'New' },
            { id: 'quality', label: '🧪 Quality Lab', badge: 'AYUSH' },
            { id: 'map', label: '🗺️ Geo-Trace Map', badge: 'Live GPS' },
            { id: 'blockchain', label: '🔗 Blockchain Explorer', badge: 'Ledger' },
            { id: 'scanner', label: '🤖 AI Botanical Scan', badge: 'Vision' },
            { id: 'consumer', label: '📱 Consumer QR Verify', badge: 'Shield' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#1F5D42] text-white shadow-md shadow-emerald-900/25 scale-[1.02] backdrop-blur-md'
                    : 'text-[#24332A] dark:text-emerald-200/90 hover:bg-white/50 dark:hover:bg-emerald-900/40 hover:text-[#1F5D42] glass-subtle'
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-extrabold ${
                    isActive 
                      ? 'bg-amber-400 text-emerald-950' 
                      : 'bg-[#D4A017]/20 text-[#6B4F3A] dark:text-amber-300'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
