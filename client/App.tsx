import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { HeroLanding } from './components/layout/HeroLanding';
import { Dashboard } from './components/dashboard/Dashboard';
import { HerbRegistration } from './components/registration/HerbRegistration';
import { QualityLab } from './components/quality/QualityLab';
import { GeoTraceMap } from './components/traceability/GeoTraceMap';
import { BlockchainExplorer } from './components/blockchain/BlockchainExplorer';
import { ConsumerQRVerification } from './components/traceability/ConsumerQRVerification';
import { AIBotanicalScanner } from './components/ai/AIBotanicalScanner';
import { Footer } from './components/layout/Footer';
import { INITIAL_HERB_BATCHES } from '../shared/data/mockData';
import { HerbBatch, UserRole } from '../shared/types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [userRole, setUserRole] = useState<UserRole>('farmer');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [batches, setBatches] = useState<HerbBatch[]>(INITIAL_HERB_BATCHES);
  const [selectedBatchId, setSelectedBatchId] = useState<string>(INITIAL_HERB_BATCHES[0].id);

  // Sync dark mode class with root html
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleBatchCreated = (newBatch: HerbBatch) => {
    setBatches(prev => [newBatch, ...prev]);
    setSelectedBatchId(newBatch.id);
  };

  const handleSearchTrace = (query: string) => {
    const found = batches.find(
      b => b.id.toLowerCase().includes(query.toLowerCase().trim()) ||
           b.herbName.toLowerCase().includes(query.toLowerCase().trim())
    );
    if (found) {
      setSelectedBatchId(found.id);
      setActiveTab('consumer');
    } else {
      setActiveTab('consumer');
    }
  };

  const handleSelectBatch = (batchId: string) => {
    setSelectedBatchId(batchId);
  };

  return (
    <div className={`min-h-screen font-['Plus_Jakarta_Sans',sans-serif] bg-ayur-mesh text-[#24332A] dark:text-[#E8F5E9] transition-colors duration-200 relative overflow-x-hidden`}>
      {/* Frosted Glass Background Ambient Glowing Orbs */}
      <div className="fixed top-[-80px] left-[-80px] w-[450px] h-[450px] bg-gradient-to-br from-[#D4A017]/20 to-[#E67E22]/15 dark:from-[#D4A017]/10 dark:to-[#E67E22]/5 rounded-full blur-[110px] pointer-events-none -z-10 animate-soft-pulse"></div>
      <div className="fixed bottom-[-100px] right-[-60px] w-[550px] h-[550px] bg-gradient-to-tl from-[#1F5D42]/20 to-[#4F8A5B]/15 dark:from-[#1F5D42]/20 dark:to-[#4F8A5B]/10 rounded-full blur-[130px] pointer-events-none -z-10"></div>
      <div className="fixed top-[45%] right-[10%] w-[380px] h-[380px] bg-gradient-to-br from-[#6C5CE7]/15 to-[#4F8A5B]/10 dark:from-[#6C5CE7]/10 dark:to-[#1F5D42]/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={setUserRole}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchTrace={handleSearchTrace}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        batchesCount={batches.length}
      />

      {/* Main App Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10">
        {activeTab === 'landing' && (
          <HeroLanding
            onNavigate={setActiveTab}
            featuredBatches={batches}
            onSelectBatch={handleSelectBatch}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            batches={batches}
            userRole={userRole}
            onNavigate={setActiveTab}
            onSelectBatch={handleSelectBatch}
          />
        )}

        {activeTab === 'register' && (
          <HerbRegistration
            onBatchCreated={handleBatchCreated}
            onNavigate={setActiveTab}
            onSelectBatch={handleSelectBatch}
          />
        )}

        {activeTab === 'quality' && (
          <QualityLab
            batches={batches}
            selectedBatchId={selectedBatchId}
            onSelectBatch={handleSelectBatch}
          />
        )}

        {activeTab === 'map' && (
          <GeoTraceMap
            batches={batches}
            onSelectBatch={handleSelectBatch}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'blockchain' && (
          <BlockchainExplorer
            batches={batches}
            selectedBatchId={selectedBatchId}
            onSelectBatch={handleSelectBatch}
          />
        )}

        {activeTab === 'consumer' && (
          <ConsumerQRVerification
            batches={batches}
            selectedBatchId={selectedBatchId}
            onSelectBatch={handleSelectBatch}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'scanner' && (
          <AIBotanicalScanner />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={setActiveTab} />
    </div>
  );
}
