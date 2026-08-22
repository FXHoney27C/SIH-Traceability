import React from 'react';
import { 
  Leaf, 
  MapPin, 
  FlaskConical, 
  Cpu, 
  Building2, 
  Package, 
  QrCode, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Search,
  Lock,
  Globe2,
  Award
} from 'lucide-react';
import { HerbBatch } from '../../../shared/types';

interface HeroLandingProps {
  onNavigate: (tab: string) => void;
  featuredBatches: HerbBatch[];
  onSelectBatch: (batchId: string) => void;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({
  onNavigate,
  featuredBatches,
  onSelectBatch
}) => {
  const steps = [
    {
      id: 'herb',
      title: 'HERB',
      subtitle: 'Wild & Cultivated',
      icon: '🌱',
      color: 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300',
      glow: 'shadow-emerald-500/20',
      badge: 'Botanical Origin',
      desc: 'Nagori Ashwagandha & Himalayan Tulsi'
    },
    {
      id: 'farm',
      title: 'FARM',
      subtitle: 'Geo-Tagged GPS',
      icon: '📍',
      color: 'border-[#C96B4B] bg-orange-50/80 dark:bg-orange-950/40 text-[#C96B4B] dark:text-orange-300',
      glow: 'shadow-orange-500/20',
      badge: 'Elevation & Soil',
      desc: 'Nashik, Maharashtra (19.997° N)'
    },
    {
      id: 'lab',
      title: 'LAB',
      subtitle: 'AYUSH Testing',
      icon: '🧪',
      color: 'border-[#D4A017] bg-amber-50/80 dark:bg-amber-950/40 text-[#6B4F3A] dark:text-amber-300',
      glow: 'shadow-amber-500/20',
      badge: 'HPTLC 96% Purity',
      desc: 'Zero heavy metals & microbes'
    },
    {
      id: 'process',
      title: 'PROCESS',
      subtitle: 'Solar Dehydration',
      icon: '⚙️',
      color: 'border-[#E67E22] bg-amber-50/80 dark:bg-amber-950/40 text-[#E67E22] dark:text-orange-300',
      glow: 'shadow-orange-500/20',
      badge: '38°C Controlled',
      desc: 'Active withanolides preserved'
    },
    {
      id: 'manufacturer',
      title: 'MANUFACTURER',
      subtitle: 'GMP Pharma Hub',
      icon: '🏭',
      color: 'border-[#6C5CE7] bg-purple-50/80 dark:bg-purple-950/40 text-[#6C5CE7] dark:text-purple-300',
      glow: 'shadow-purple-500/20',
      badge: 'Smart Contract',
      desc: 'Tamper-proof jar sealing'
    },
    {
      id: 'product',
      title: 'PRODUCT',
      subtitle: 'Certified Herbal',
      icon: '📦',
      color: 'border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200',
      glow: 'shadow-emerald-500/20',
      badge: 'Grade A+ Formula',
      desc: 'KSM-66 Pure Churna Jar'
    },
    {
      id: 'qr',
      title: 'QR CODE',
      subtitle: 'Consumer Verify',
      icon: '📱',
      color: 'border-[#E67E22] bg-gradient-to-br from-amber-100 to-orange-100 dark:from-emerald-900/60 dark:to-purple-900/40 text-[#24332A] dark:text-amber-200',
      glow: 'shadow-orange-500/30',
      badge: 'Instant Provenance',
      desc: '1-Click Full Farm-to-Bottle Trace'
    }
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Main Full-Screen Hero Section */}
      <section className="relative overflow-hidden rounded-[32px] glass-panel border border-white/85 dark:border-emerald-700/30 p-6 sm:p-10 lg:p-14 shadow-2xl">
        {/* Background Botanical & Wave Accents */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-emerald-500/15 dark:bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-amber-500/15 dark:bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Hero Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-white/70 dark:border-emerald-500/30 text-[#1F5D42] dark:text-emerald-300 text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>Ayurvedic Botanical Integrity • Powered by Blockchain</span>
            </div>

            <h1 className="font-['Outfit',sans-serif] text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#24332A] dark:text-emerald-50 leading-[1.15]">
              Know the Journey Behind Every{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1F5D42] via-[#4F8A5B] to-[#E67E22] dark:from-emerald-400 dark:via-amber-300 dark:to-orange-400">
                Ayurvedic Medicine
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#6B6B63] dark:text-emerald-200/80 font-normal leading-relaxed max-w-xl">
              Trace every medicinal herb from its geo-tagged origin to the final Ayurvedic formulation using blockchain-powered transparency, real-time AI botanical species validation, and AYUSH-compliant laboratory test scorecards.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-trace-product-cta"
                onClick={() => onNavigate('consumer')}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#E67E22] via-[#F39C4A] to-[#E67E22] hover:from-[#d35400] hover:to-[#E67E22] text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-600/30 hover:shadow-orange-600/45 hover:-translate-y-0.5 transition-all flex items-center space-x-2.5 cursor-pointer"
              >
                <span>🟠 Trace Your Product</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-join-network-cta"
                onClick={() => onNavigate('register')}
                className="px-7 py-3.5 rounded-2xl glass-card hover:bg-white/70 dark:hover:bg-emerald-900/60 text-[#1F5D42] dark:text-emerald-300 border border-white/80 dark:border-emerald-600/50 font-bold text-sm sm:text-base shadow-sm hover:-translate-y-0.5 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>🌿 Join the Network</span>
              </button>
            </div>

            {/* Key Trust Metrics Pill Grid */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/60 dark:border-emerald-800/30">
              <div className="p-3.5 rounded-2xl glass-card border border-white/80 dark:border-emerald-800/30">
                <div className="text-xl sm:text-2xl font-black text-[#1F5D42] dark:text-emerald-300 font-['Outfit']">
                  100%
                </div>
                <div className="text-[11px] text-[#6B6B63] dark:text-emerald-400 font-medium">
                  Geo-Tagged Origin
                </div>
              </div>
              <div className="p-3.5 rounded-2xl glass-card border border-white/80 dark:border-emerald-800/30">
                <div className="text-xl sm:text-2xl font-black text-[#D4A017] dark:text-amber-300 font-['Outfit']">
                  0%
                </div>
                <div className="text-[11px] text-[#6B6B63] dark:text-emerald-400 font-medium">
                  Adulteration Target
                </div>
              </div>
              <div className="p-3.5 rounded-2xl glass-card border border-white/80 dark:border-emerald-800/30">
                <div className="text-xl sm:text-2xl font-black text-[#6C5CE7] dark:text-purple-300 font-['Outfit']">
                  SHA-256
                </div>
                <div className="text-[11px] text-[#6B6B63] dark:text-emerald-400 font-medium">
                  Immutable Ledger
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Visual: Connected Floating Glass Cards */}
          <div className="lg:col-span-6 relative">
            <div className="glass-panel rounded-3xl p-5 border border-white/90 dark:border-emerald-700/40 shadow-2xl relative">
              <div className="flex items-center justify-between pb-3 border-b border-white/60 dark:border-emerald-800/30 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1F5D42] dark:text-emerald-300">
                    Live Farm-to-Bottle Traceability Chain
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-[#E67E22] glass-pill px-2.5 py-0.5 rounded-full shadow-xs">
                  Interactive Node Flow
                </span>
              </div>

              {/* Vertical connected step pipeline */}
              <div className="space-y-2 relative">
                {steps.map((step, idx) => (
                  <div key={step.id} className="relative">
                    <div 
                      onClick={() => onNavigate(step.id === 'herb' || step.id === 'farm' ? 'register' : step.id === 'lab' ? 'quality' : step.id === 'qr' ? 'consumer' : 'blockchain')}
                      className={`group flex items-center justify-between p-2.5 sm:p-3 rounded-2xl glass-card border-l-4 ${step.color} shadow-sm ${step.glow} hover:scale-[1.02] transition-all duration-200 cursor-pointer`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-xl glass-subtle shadow-inner flex items-center justify-center text-lg">
                          {step.icon}
                        </div>
                        <div className="text-left">
                          <div className="flex items-center space-x-1.5">
                            <span className="font-['Outfit',sans-serif] font-bold text-xs sm:text-sm text-[#24332A] dark:text-emerald-100">
                              {step.title}
                            </span>
                            <span className="text-[10px] font-medium opacity-80">
                              • {step.subtitle}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#6B6B63] dark:text-emerald-300/80 line-clamp-1">
                            {step.desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full glass-subtle shadow-xs">
                          {step.badge}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>

                    {/* Connecting Connector Line */}
                    {idx < steps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <div className="w-0.5 h-3 bg-gradient-to-b from-amber-400 to-[#1F5D42] dark:from-emerald-400 dark:to-purple-400 opacity-60"></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Verified Ayurvedic Batches */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-lg">🌿</span>
              <h2 className="font-['Outfit',sans-serif] text-2xl font-bold text-[#24332A] dark:text-emerald-100">
                Verified Ayurvedic Batches in Circulation
              </h2>
            </div>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400 font-medium">
              Click any batch to inspect its complete origin map, lab test certificate, and blockchain SHA-256 records.
            </p>
          </div>

          <button
            id="view-all-batches-btn"
            onClick={() => onNavigate('dashboard')}
            className="self-start sm:self-auto text-xs font-bold text-[#1F5D42] dark:text-emerald-300 hover:text-[#E67E22] flex items-center space-x-1"
          >
            <span>View Full Supply Chain Database ({featuredBatches.length} Batches)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredBatches.map((batch) => (
            <div
              key={batch.id}
              id={`batch-card-${batch.id}`}
              onClick={() => {
                onSelectBatch(batch.id);
                onNavigate('consumer');
              }}
              className="group rounded-3xl glass-card border border-white/80 dark:border-emerald-800/40 p-5 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Header status bar */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md glass-subtle text-[#6B4F3A] dark:text-amber-300 border border-amber-300/40 dark:border-emerald-700/50">
                    {batch.id}
                  </span>
                  <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold glass-subtle text-[#1F5D42] dark:text-emerald-300">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>{batch.status}</span>
                  </span>
                </div>

                {/* Herb Info */}
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden glass-subtle border border-white/60 dark:border-emerald-700/30 flex-shrink-0 shadow-inner">
                    <img 
                      src={batch.images[0] || 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300'} 
                      alt={batch.herbName} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="font-['Outfit',sans-serif] text-base font-bold text-[#24332A] dark:text-emerald-100 group-hover:text-[#1F5D42] dark:group-hover:text-emerald-300 transition-colors">
                      {batch.herbName}
                    </h3>
                    <p className="text-xs italic text-[#6B6B63] dark:text-emerald-400/80">
                      {batch.botanicalName}
                    </p>
                    <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.2 rounded-md glass-subtle text-[#6B4F3A] dark:text-amber-300">
                      {batch.sourceType === 'CULTIVATED' ? '🌱 Cultivated' : '🌿 Wild Collected'}
                    </span>
                  </div>
                </div>

                {/* Farmer & Location details */}
                <div className="space-y-1.5 text-xs text-[#6B6B63] dark:text-emerald-300/80 py-3 border-y border-white/60 dark:border-emerald-800/30">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">👨🌾 Farmer / FPO:</span>
                    <span className="font-semibold text-[#24332A] dark:text-emerald-100">{batch.farmer.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">📍 Origin:</span>
                    <span className="font-semibold text-[#24332A] dark:text-emerald-100">{batch.geoLocation.state}, India</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">🧪 Lab Quality Score:</span>
                    <span className="font-bold text-[#1F5D42] dark:text-emerald-300">
                      {batch.labTest?.qualityScore || 95}/100 ✓
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-4 pt-2 flex items-center justify-between">
                <div className="text-[11px] text-[#6C5CE7] dark:text-purple-300 font-mono flex items-center space-x-1">
                  <Lock className="w-3 h-3" />
                  <span>{batch.blockchainLedger.length} Blocks Mined</span>
                </div>
                <div className="text-xs font-bold text-[#E67E22] group-hover:translate-x-1 transition-transform flex items-center space-x-1">
                  <span>Verify QR</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why AyurTrace Chain Pillar Cards */}
      <section className="rounded-[32px] glass-panel bg-gradient-to-br from-[#1F5D42]/90 via-[#2D6A4F]/85 to-[#1B4332]/90 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-white/30 backdrop-blur-xl">
        <div className="max-w-3xl space-y-4 relative z-10">
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-300 glass-subtle px-3 py-1 rounded-full border border-white/20">
            National AYUSH Traceability Standard
          </span>
          <h2 className="font-['Outfit',sans-serif] text-2xl sm:text-4xl font-extrabold text-white">
            Transforming Indian Herbal Medicine with Blockchain & Artificial Intelligence
          </h2>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
            Countering herb substitution, preserving traditional harvesting communities, and providing consumers 100% verified transparency from wild harvest forests to therapeutic formulations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 relative z-10">
          {[
            {
              title: "Geo-Fenced Harvesting",
              desc: "Tamper-proof GPS coordinate binding ensures herbs come from organic certified bio-reserves.",
              icon: "📍"
            },
            {
              title: "AI Species Classifier",
              desc: "Computer vision taxonomy algorithms evaluate macroscopic morphology against API Monographs.",
              icon: "🤖"
            },
            {
              title: "Lab Assay Scorecard",
              desc: "Moisture, heavy metals, microbial assays, and active phytochemical purity recorded on-chain.",
              icon: "🧪"
            },
            {
              title: "Consumer QR Shield",
              desc: "Instant mobile QR scan reveals the farmer's story, lab certificate, and blockchain timestamps.",
              icon: "🛡️"
            }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-2xl glass-subtle border border-white/20 backdrop-blur-lg">
              <div className="text-2xl mb-2">{item.icon}</div>
              <h3 className="font-bold text-sm text-amber-200 mb-1">{item.title}</h3>
              <p className="text-xs text-emerald-100/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
