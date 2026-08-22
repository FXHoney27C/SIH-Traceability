import React, { useState } from 'react';
import { 
  Leaf, 
  FlaskConical, 
  Boxes, 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck, 
  ArrowUpRight, 
  MapPin, 
  QrCode, 
  Calendar,
  ExternalLink,
  Filter,
  CheckCircle2,
  Lock,
  ChevronRight
} from 'lucide-react';
import { HerbBatch, UserRole } from '../../../shared/types';

interface DashboardProps {
  batches: HerbBatch[];
  userRole: UserRole;
  onNavigate: (tab: string) => void;
  onSelectBatch: (batchId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  batches,
  userRole,
  onNavigate,
  onSelectBatch
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'MANUFACTURED' | 'LAB_TESTED' | 'PROCESSED'>('ALL');

  // Greeting by role
  const greetingNames: Record<UserRole, { name: string; subtitle: string }> = {
    farmer: { name: 'Ramesh Patil', subtitle: 'Sahyadri Herbal Farmers Producer Co.' },
    lab_analyst: { name: 'Dr. Ananya Sharma', subtitle: 'National AYUSH Quality Testing Lab, Pune' },
    processor: { name: 'Vikas Verma', subtitle: 'Vaidya Agro-Herbal Plant' },
    manufacturer: { name: 'AyurVeda Pharma Team', subtitle: 'GMP Formulation Hub, Mumbai' },
    consumer: { name: 'Valued Consumer', subtitle: 'Ayurvedic Authenticity & Purity Explorer' },
    ayush_auditor: { name: 'AYUSH Regulatory Auditor', subtitle: 'National Traceability Compliance Grid' },
  };

  const currentGreeting = greetingNames[userRole] || greetingNames.farmer;

  // Stats calculation
  const totalBatches = batches.length;
  const verifiedBatches = batches.filter(b => b.labTest && b.labTest.passed).length;
  const totalBlockchainEvents = batches.reduce((acc, b) => acc + b.blockchainLedger.length, 0) + 14820;
  const totalProductsTraced = batches.filter(b => b.productDetails).length * 8400 + 48200;
  const qualityAlerts = 0;

  const filteredBatches = batches.filter(b => {
    if (selectedFilter === 'ALL') return true;
    return b.status === selectedFilter;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Personalized Welcome Banner */}
      <div className="relative overflow-hidden rounded-[32px] glass-panel bg-gradient-to-r from-[#1F5D42]/90 via-[#2F7754]/85 to-[#E67E22]/90 text-white p-6 sm:p-8 shadow-2xl border border-white/40 backdrop-blur-xl">
        {/* Botanical Ambient Glow */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-amber-400/25 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold glass-subtle px-3 py-1 rounded-full text-amber-200 border border-white/25">
              <span>🌿</span>
              <span>Live AYUSH Supply Chain Grid • Active</span>
            </div>
            <h1 className="font-['Outfit',sans-serif] text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Good Morning, {currentGreeting.name} 🌿
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 font-medium max-w-xl">
              Here is what is happening across the Ayurvedic supply chain today. All geo-tagged harvests, lab assays, and blockchain blocks are synchronized in real-time.
            </p>
          </div>

          <div className="flex items-center space-x-3 self-start md:self-auto">
            <button
              id="dashboard-register-btn"
              onClick={() => onNavigate('register')}
              className="px-4 py-2.5 rounded-xl bg-white text-[#1F5D42] hover:bg-amber-50 font-bold text-xs shadow-md hover:scale-105 transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Leaf className="w-4 h-4 text-[#E67E22]" />
              <span>Register New Batch</span>
            </button>
            <button
              id="dashboard-map-btn"
              onClick={() => onNavigate('map')}
              className="px-4 py-2.5 rounded-xl glass-subtle hover:bg-white/20 text-white border border-white/30 font-bold text-xs backdrop-blur-md transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-amber-300" />
              <span>Geo Map</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5 Distinctly Colored Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Total Herb Batches (Green) */}
        <div 
          id="stat-card-batches"
          className="rounded-2xl glass-card border-t-4 border-t-[#1F5D42] border-x border-b border-white/80 dark:border-emerald-800/40 p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6B6B63] dark:text-emerald-300">🌿 Total Herb Batches</span>
            <span className="w-7 h-7 rounded-lg glass-subtle flex items-center justify-center text-xs text-[#1F5D42]">
              🌱
            </span>
          </div>
          <div className="mt-3">
            <div className="font-['Outfit'] text-2xl sm:text-3xl font-black text-[#24332A] dark:text-emerald-100">
              1,248
            </div>
            <div className="mt-1 flex items-center text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
              <span>↑ 18% this month</span>
            </div>
          </div>
        </div>

        {/* Card 2: Quality Verified (Gold) */}
        <div 
          id="stat-card-quality"
          className="rounded-2xl glass-card border-t-4 border-t-[#D4A017] border-x border-b border-white/80 dark:border-emerald-800/40 p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6B6B63] dark:text-emerald-300">🧪 Quality Verified</span>
            <span className="w-7 h-7 rounded-lg glass-subtle flex items-center justify-center text-xs text-[#D4A017]">
              ✨
            </span>
          </div>
          <div className="mt-3">
            <div className="font-['Outfit'] text-2xl sm:text-3xl font-black text-[#D4A017] dark:text-amber-300">
              1,189
            </div>
            <div className="mt-1 flex items-center text-[11px] font-bold text-amber-700 dark:text-amber-400">
              <CheckCircle2 className="w-3.5 h-3.5 mr-0.5" />
              <span>98.4% Pass Rate</span>
            </div>
          </div>
        </div>

        {/* Card 3: Blockchain Events (Purple) */}
        <div 
          id="stat-card-blockchain"
          className="rounded-2xl glass-card border-t-4 border-t-[#6C5CE7] border-x border-b border-white/80 dark:border-emerald-800/40 p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6B6B63] dark:text-emerald-300">🔗 Blockchain Events</span>
            <span className="w-7 h-7 rounded-lg glass-subtle flex items-center justify-center text-xs text-[#6C5CE7]">
              ⛓️
            </span>
          </div>
          <div className="mt-3">
            <div className="font-['Outfit'] text-2xl sm:text-3xl font-black text-[#6C5CE7] dark:text-purple-300">
              {totalBlockchainEvents.toLocaleString()}
            </div>
            <div className="mt-1 flex items-center text-[11px] font-bold text-purple-600 dark:text-purple-400">
              <Lock className="w-3.5 h-3.5 mr-0.5" />
              <span>SHA-256 Validated</span>
            </div>
          </div>
        </div>

        {/* Card 4: Products Traced (Orange) */}
        <div 
          id="stat-card-products"
          className="rounded-2xl glass-card border-t-4 border-t-[#E67E22] border-x border-b border-white/80 dark:border-emerald-800/40 p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6B6B63] dark:text-emerald-300">📦 Products Traced</span>
            <span className="w-7 h-7 rounded-lg glass-subtle flex items-center justify-center text-xs text-[#E67E22]">
              📱
            </span>
          </div>
          <div className="mt-3">
            <div className="font-['Outfit'] text-2xl sm:text-3xl font-black text-[#E67E22] dark:text-orange-300">
              {totalProductsTraced.toLocaleString()}
            </div>
            <div className="mt-1 flex items-center text-[11px] font-bold text-orange-600 dark:text-orange-400">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
              <span>↑ 24% QR scans</span>
            </div>
          </div>
        </div>

        {/* Card 5: Quality Alerts (Terracotta/Red) */}
        <div 
          id="stat-card-alerts"
          className="rounded-2xl glass-card border-t-4 border-t-[#C96B4B] border-x border-b border-white/80 dark:border-emerald-800/40 p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6B6B63] dark:text-emerald-300">⚠️ Quality Alerts</span>
            <span className="w-7 h-7 rounded-lg glass-subtle flex items-center justify-center text-xs text-[#C96B4B]">
              🛡️
            </span>
          </div>
          <div className="mt-3">
            <div className="font-['Outfit'] text-2xl sm:text-3xl font-black text-[#C96B4B] dark:text-rose-400">
              0
            </div>
            <div className="mt-1 flex items-center text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5 mr-0.5" />
              <span>100% API Compliant</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Charts & Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Herb Volume Distribution Chart */}
        <div className="lg:col-span-7 rounded-3xl glass-panel p-6 shadow-md border border-white/80 dark:border-emerald-800/40">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-['Outfit'] font-bold text-base text-[#24332A] dark:text-emerald-100">
                🌿 Botanical Supply by Species (Kg Volume)
              </h3>
              <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
                Seasonal harvest allocation across certified Indian AYUSH zones
              </p>
            </div>
            <span className="text-xs font-bold text-[#1F5D42] dark:text-emerald-300 glass-subtle px-2.5 py-1 rounded-lg">
              August 2026
            </span>
          </div>

          {/* Graphical Progress Bars */}
          <div className="space-y-4 pt-2">
            {[
              { name: 'Ashwagandha (Withania somnifera)', kg: 850, max: 1200, pct: '71%', color: 'bg-gradient-to-r from-emerald-600 to-emerald-400', state: 'Maharashtra & MP' },
              { name: 'Lakadong Turmeric (Curcuma longa)', kg: 1200, max: 1200, pct: '100%', color: 'bg-gradient-to-r from-amber-500 to-[#D4A017]', state: 'Meghalaya Hills' },
              { name: 'Shatavari (Asparagus racemosus)', kg: 620, max: 1200, pct: '52%', color: 'bg-gradient-to-r from-[#E67E22] to-orange-400', state: 'Western Ghats (Kerala)' },
              { name: 'Brahmi (Bacopa monnieri)', kg: 510, max: 1200, pct: '42%', color: 'bg-gradient-to-r from-[#6C5CE7] to-indigo-400', state: 'Sundarbans Wetlands' },
              { name: 'Krishna Tulsi (Ocimum tenuiflorum)', kg: 420, max: 1200, pct: '35%', color: 'bg-gradient-to-r from-[#C96B4B] to-rose-400', state: 'Garhwal Himalayas' },
            ].map((herb, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-[#24332A] dark:text-emerald-100">{herb.name}</span>
                    <span className="text-[10px] text-[#6B6B63] dark:text-emerald-400">({herb.state})</span>
                  </div>
                  <span className="font-mono font-bold text-[#1F5D42] dark:text-emerald-300">{herb.kg} Kg</span>
                </div>
                <div className="w-full h-3 rounded-full bg-white/50 dark:bg-emerald-950/60 overflow-hidden border border-white/60">
                  <div 
                    className={`h-full ${herb.color} rounded-full transition-all duration-500`}
                    style={{ width: herb.pct }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Lab Score Radar & Compliance Summary */}
        <div className="lg:col-span-5 rounded-3xl glass-panel p-6 shadow-md border border-white/80 dark:border-emerald-800/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-['Outfit'] font-bold text-base text-[#24332A] dark:text-emerald-100">
                  🧪 Quality & Purity Assurance Index
                </h3>
                <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
                  Phytochemical standardization benchmarks
                </p>
              </div>
              <span className="text-xs font-bold text-[#D4A017] dark:text-amber-300 glass-subtle px-2.5 py-1 rounded-lg">
                Grade A+
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="p-3 rounded-2xl glass-card border border-emerald-500/20 text-center">
                <div className="text-xl font-black text-emerald-800 dark:text-emerald-300 font-['Outfit']">
                  96.8%
                </div>
                <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                  Avg Active Phytochemical
                </div>
              </div>

              <div className="p-3 rounded-2xl glass-card border border-amber-500/20 text-center">
                <div className="text-xl font-black text-[#D4A017] dark:text-amber-300 font-['Outfit']">
                  7.1%
                </div>
                <div className="text-[10px] font-bold text-[#6B4F3A] dark:text-amber-400 mt-0.5">
                  Moisture (Ceiling 10%)
                </div>
              </div>

              <div className="p-3 rounded-2xl glass-card border border-purple-500/20 text-center">
                <div className="text-xl font-black text-[#6C5CE7] dark:text-purple-300 font-['Outfit']">
                  0 ppm
                </div>
                <div className="text-[10px] font-bold text-purple-700 dark:text-purple-400 mt-0.5">
                  Heavy Metal Residue
                </div>
              </div>

              <div className="p-3 rounded-2xl glass-card border border-orange-500/20 text-center">
                <div className="text-xl font-black text-[#E67E22] dark:text-orange-300 font-['Outfit']">
                  100%
                </div>
                <div className="text-[10px] font-bold text-orange-700 dark:text-orange-400 mt-0.5">
                  Pesticide Clean Pass
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/60 dark:border-emerald-800/30 flex items-center justify-between">
            <span className="text-xs text-[#6B6B63] dark:text-emerald-400">
              Official CSIR & NABL Accredited Testing
            </span>
            <button
              id="view-quality-lab-cta"
              onClick={() => onNavigate('quality')}
              className="text-xs font-bold text-[#1F5D42] dark:text-emerald-300 hover:text-[#E67E22] flex items-center space-x-1"
            >
              <span>Open Quality Lab</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Batch Traceability Table & Records */}
      <div className="rounded-3xl glass-panel p-6 shadow-md border border-white/80 dark:border-emerald-800/40 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-['Outfit'] font-bold text-lg text-[#24332A] dark:text-emerald-100">
              📦 Live Supply Chain Batch Register
            </h3>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
              Interactive ledger of registered batches with geo-tags and blockchain cryptographic records
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
            {(['ALL', 'MANUFACTURED', 'LAB_TESTED', 'PROCESSED'] as const).map((filter) => (
              <button
                key={filter}
                id={`filter-btn-${filter}`}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedFilter === filter
                    ? 'bg-[#1F5D42] text-white shadow-xs'
                    : 'glass-subtle text-[#6B4F3A] dark:text-emerald-300 hover:bg-white/60'
                }`}
              >
                {filter === 'ALL' ? 'All Batches' : filter.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Batches Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/60 dark:border-emerald-800/30 text-[#6B6B63] dark:text-emerald-400 font-bold uppercase text-[10px]">
                <th className="py-3 px-3">Batch ID</th>
                <th className="py-3 px-3">Medicinal Herb</th>
                <th className="py-3 px-3">Farmer / FPO</th>
                <th className="py-3 px-3">Geo Origin</th>
                <th className="py-3 px-3">Quantity</th>
                <th className="py-3 px-3">Quality Score</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/40 dark:divide-emerald-800/20">
              {filteredBatches.map((batch) => (
                <tr 
                  key={batch.id} 
                  id={`table-row-${batch.id}`}
                  className="hover:bg-white/50 dark:hover:bg-emerald-900/30 transition-colors group cursor-pointer"
                  onClick={() => {
                    onSelectBatch(batch.id);
                    onNavigate('consumer');
                  }}
                >
                  <td className="py-3 px-3 font-mono font-bold text-[#1F5D42] dark:text-emerald-300">
                    {batch.id}
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-bold text-[#24332A] dark:text-emerald-100">{batch.herbName}</div>
                    <div className="text-[10px] italic text-[#6B6B63] dark:text-emerald-400">{batch.botanicalName}</div>
                  </td>
                  <td className="py-3 px-3 font-medium text-[#24332A] dark:text-emerald-200">
                    {batch.farmer.name}
                  </td>
                  <td className="py-3 px-3 text-[#6B6B63] dark:text-emerald-300">
                    📍 {batch.geoLocation.state}
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-[#24332A] dark:text-emerald-100">
                    {batch.quantityKg} kg
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full font-bold text-[11px] glass-subtle text-[#D4A017] dark:text-amber-300 border border-amber-300/40">
                      ★ {batch.labTest?.qualityScore || 95}/100
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold glass-subtle text-[#1F5D42] dark:text-emerald-300 border border-emerald-300/40">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                      <span>{batch.status}</span>
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      id={`action-trace-${batch.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectBatch(batch.id);
                        onNavigate('consumer');
                      }}
                      className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#E67E22] to-[#F39C4A] hover:from-[#d35400] hover:to-[#E67E22] text-white font-bold text-[11px] shadow-xs transition-all"
                    >
                      Trace QR
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
