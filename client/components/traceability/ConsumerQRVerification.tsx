import React, { useState } from 'react';
import { 
  QrCode, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Sparkles, 
  Lock, 
  FlaskConical, 
  Building2, 
  Award, 
  ArrowRight, 
  User, 
  Share2, 
  Printer, 
  Search,
  ExternalLink
} from 'lucide-react';
import { HerbBatch } from '../../../shared/types';

interface ConsumerQRVerificationProps {
  batches: HerbBatch[];
  selectedBatchId?: string;
  onSelectBatch: (batchId: string) => void;
  onNavigate: (tab: string) => void;
}

export const ConsumerQRVerification: React.FC<ConsumerQRVerificationProps> = ({
  batches,
  selectedBatchId,
  onSelectBatch,
  onNavigate
}) => {
  const activeBatch = batches.find(b => b.id === selectedBatchId) || batches[0];
  const [searchBatchId, setSearchBatchId] = useState<string>('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = batches.find(
      b => b.id.toLowerCase().includes(searchBatchId.toLowerCase().trim()) ||
           b.herbName.toLowerCase().includes(searchBatchId.toLowerCase().trim())
    );
    if (found) {
      onSelectBatch(found.id);
    }
  };

  const product = activeBatch.productDetails || {
    productName: `${activeBatch.herbName} Pure Organic Churna`,
    sku: `SKU-${activeBatch.id.replace('AT-', '')}`,
    brand: 'AyurVeda Botanicals Ltd',
    manufactureDate: '2026-08-16',
    expiryDate: '2028-08-15',
    dosageForm: 'Fine Bio-Potent Powder (Churna)',
    standardizedPotency: '96.8% Active Phytochemical Complex',
    ayushLicenseNumber: 'AYUSH/MH/GMP/2026/0994',
    mrpINR: 649,
    qrCodeString: `https://ayurtrace.gov.in/verify/${activeBatch.id}`,
    dosageRecommendation: '1 teaspoon (3g-5g) twice daily with warm milk or honey, as directed by an Ayurvedic physician.',
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Top Search & Batch Selector */}
      <div className="rounded-[32px] glass-panel p-6 shadow-md border border-white/80 dark:border-emerald-800/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#E67E22] glass-subtle px-3 py-1 rounded-full mb-1 border border-white/40">
              <span>📱</span>
              <span>Consumer Product Provenance & QR Portal</span>
            </div>
            <h2 className="font-['Outfit'] text-2xl font-bold text-[#24332A] dark:text-emerald-100">
              Verify Ayurvedic Medicine Authenticity
            </h2>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
              Scan product QR code or enter Batch ID to reveal the full botanical journey.
            </p>
          </div>

          {/* Search Box */}
          <form onSubmit={handleSearch} className="flex items-center space-x-2">
            <div className="relative">
              <input
                type="text"
                value={searchBatchId}
                onChange={(e) => setSearchBatchId(e.target.value)}
                placeholder="Enter Batch ID / QR..."
                className="w-48 sm:w-60 pl-8 pr-3 py-2 text-xs rounded-xl border border-white/80 dark:border-emerald-800/40 bg-white/60 dark:bg-emerald-950/40 backdrop-blur-md text-[#24332A] dark:text-emerald-100 placeholder-[#6B6B63] focus:ring-2 focus:ring-[#E67E22] focus:outline-none"
              />
              <Search className="w-3.5 h-3.5 text-[#6B6B63] absolute left-2.5 top-2.5" />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#E67E22] to-[#F39C4A] text-white font-bold text-xs shadow-xs cursor-pointer"
            >
              Verify
            </button>
          </form>
        </div>

        {/* Quick Batch Chips */}
        <div className="flex items-center space-x-2 mt-4 pt-3 border-t border-white/60 dark:border-emerald-800/30 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold text-[#6B6B63] dark:text-emerald-400 whitespace-nowrap">
            Sample Scans:
          </span>
          {batches.map((b) => (
            <button
              key={b.id}
              onClick={() => onSelectBatch(b.id)}
              className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeBatch.id === b.id
                  ? 'bg-[#1F5D42] text-white shadow-xs'
                  : 'glass-subtle text-[#6B4F3A] dark:text-emerald-300 hover:bg-white/60'
              }`}
            >
              {b.herbName.split(' ')[0]} ({b.id})
            </button>
          ))}
        </div>
      </div>

      {/* Verified Badge with Golden Glow & Main Certificate */}
      <div className="rounded-[32px] glass-panel border border-white/85 dark:border-emerald-700/50 p-6 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden">
        {/* Golden Glow Effect */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-gradient-to-br from-amber-400/20 to-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Top Authenticity Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/60 dark:border-emerald-800/40">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#1F5D42] via-[#D4A017] to-[#E67E22] p-0.5 shadow-lg flex items-center justify-center">
              <div className="w-full h-full bg-[#1F5D42] rounded-[14px] flex items-center justify-center text-white">
                <ShieldCheck className="w-8 h-8 text-amber-300 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full glass-subtle text-emerald-800 dark:text-emerald-300 font-extrabold text-[11px] mb-1 border border-emerald-500/20">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Authentic Ayurvedic Product — ✓ Blockchain Verified</span>
              </div>
              <h3 className="font-['Outfit'] text-2xl font-black text-[#24332A] dark:text-emerald-50">
                {product.productName}
              </h3>
              <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
                Manufactured by <span className="font-bold text-[#24332A] dark:text-emerald-200">{product.brand}</span> • {product.ayushLicenseNumber}
              </p>
            </div>
          </div>

          <div className="text-right self-start sm:self-auto space-y-1">
            <div className="font-mono text-xs font-bold text-[#1F5D42] dark:text-emerald-300 glass-subtle px-3 py-1.5 rounded-xl border border-emerald-300/50">
              Batch: {activeBatch.id}
            </div>
            <div className="text-[10px] text-[#6B6B63] dark:text-emerald-400">
              Exp: {product.expiryDate}
            </div>
          </div>
        </div>

        {/* Product Details Grid & Simulated QR Code */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-2xl glass-card border border-white/70">
                <span className="text-[10px] uppercase font-bold text-[#6B6B63] dark:text-emerald-400">Botanical Taxon</span>
                <div className="font-bold italic text-[#24332A] dark:text-emerald-100 mt-0.5">{activeBatch.botanicalName}</div>
              </div>

              <div className="p-3 rounded-2xl glass-card border border-white/70">
                <span className="text-[10px] uppercase font-bold text-[#6B6B63] dark:text-emerald-400">Standardized Potency</span>
                <div className="font-bold text-[#D4A017] mt-0.5">{product.standardizedPotency}</div>
              </div>

              <div className="p-3 rounded-2xl glass-card border border-white/70">
                <span className="text-[10px] uppercase font-bold text-[#6B6B63] dark:text-emerald-400">Dosage Form</span>
                <div className="font-bold text-[#24332A] dark:text-emerald-100 mt-0.5">{product.dosageForm}</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl glass-card border border-white/70 text-xs space-y-1">
              <span className="font-bold text-[#1F5D42] dark:text-emerald-300">🌿 Ayurvedic Usage & Dosage:</span>
              <p className="text-[#6B6B63] dark:text-emerald-200/90 leading-relaxed">
                {product.dosageRecommendation}
              </p>
            </div>
          </div>

          {/* Simulated QR Code Card */}
          <div className="md:col-span-4 p-5 rounded-3xl glass-card border-2 border-[#D4A017]/40 text-center space-y-3 shadow-md">
            <div className="w-36 h-36 mx-auto glass-subtle p-2 rounded-2xl border border-amber-200 dark:border-emerald-800 flex items-center justify-center">
              <div className="relative">
                <QrCode className="w-28 h-28 text-[#1F5D42] dark:text-emerald-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-amber-400 text-emerald-950 text-[10px] font-black flex items-center justify-center shadow-xs">
                    🌿
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="font-mono text-xs font-bold text-[#24332A] dark:text-emerald-100">
                {product.sku}
              </div>
              <p className="text-[10px] text-[#6B6B63] dark:text-emerald-400">
                Scan on mobile to view digital provenance
              </p>
            </div>
          </div>
        </div>

        {/* Complete Farm-to-Bottle Supply Chain Journey Timeline */}
        <div className="space-y-4 pt-4 border-t border-white/60 dark:border-emerald-800/40">
          <div className="flex items-center justify-between">
            <h4 className="font-['Outfit'] font-bold text-lg text-[#24332A] dark:text-emerald-100 flex items-center space-x-2">
              <span>🔗</span>
              <span>Farm-to-Bottle Supply Chain Milestones</span>
            </h4>
            <span className="text-xs font-bold text-[#1F5D42] dark:text-emerald-300">
              6 of 6 Stages Mined & Verified ✓
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {[
              { title: '1. HARVESTED', actor: activeBatch.farmer.name, date: activeBatch.harvestDate, icon: '🌱', color: 'glass-card border-emerald-500/30' },
              { title: '2. GEO-TAGGED', actor: `${activeBatch.geoLocation.state}`, date: 'Verified GPS', icon: '📍', color: 'glass-card border-orange-500/30' },
              { title: '3. LAB TESTED', actor: 'AYUSH Lab (Pune)', date: 'HPTLC 96% Pass', icon: '🧪', color: 'glass-card border-amber-500/30' },
              { title: '4. PROCESSED', actor: 'Solar Dehydration', date: '38°C Controlled', icon: '⚙️', color: 'glass-card border-orange-500/30' },
              { title: '5. FORMULATED', actor: product.brand, date: product.manufactureDate, icon: '🏭', color: 'glass-card border-purple-500/30' },
              { title: '6. QR SEALED', actor: 'Consumer Ready', date: 'Smart Minted', icon: '📦', color: 'glass-card border-emerald-500/30' },
            ].map((milestone, idx) => (
              <div 
                key={idx} 
                className={`p-3 rounded-2xl ${milestone.color} space-y-1 shadow-xs`}
              >
                <div className="text-xl">{milestone.icon}</div>
                <div className="font-['Outfit'] font-extrabold text-[11px] uppercase tracking-wide text-[#24332A] dark:text-emerald-200">
                  {milestone.title}
                </div>
                <div className="text-[10px] font-semibold truncate text-[#1F5D42] dark:text-emerald-300">{milestone.actor}</div>
                <div className="text-[9px] opacity-80">{milestone.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Farmer Story & Geo-Origin Showcase */}
        <div className="rounded-3xl glass-card border border-white/80 dark:border-emerald-800/40 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/60 dark:border-emerald-800/30">
            <h4 className="font-['Outfit'] font-bold text-base text-[#24332A] dark:text-emerald-100 flex items-center space-x-2">
              <span>👨🌾</span>
              <span>Where Did This Herb Come From?</span>
            </h4>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 glass-subtle px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              Fair Trade & Organic Certified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-4 h-40 rounded-2xl overflow-hidden glass-subtle border border-white/60">
              <img 
                src="https://images.unsplash.com/photo-1595855759920-86582396756a?w=400&auto=format&fit=crop&q=80" 
                alt="Farmer Ramesh" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:col-span-8 space-y-2 text-xs">
              <div className="font-bold text-sm text-[#24332A] dark:text-emerald-100">
                Harvested by {activeBatch.farmer.name}
              </div>
              <p className="text-[#6B6B63] dark:text-emerald-300 leading-relaxed">
                Ramesh has over 15 years of experience in organic Ayurvedic herb cultivation in the fertile Sahyadri foothills. He is a lead member of the {activeBatch.farmer.fpoOrCoop}, which trains over 200 tribal and marginal farmers in sustainable harvest protocols.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3 text-[11px] text-[#6B6B63] dark:text-emerald-400 font-medium">
                <span>📍 {activeBatch.geoLocation.locationName}, {activeBatch.geoLocation.state}</span>
                <span>•</span>
                <span>📜 {activeBatch.farmer.certificationNumber}</span>
                <span>•</span>
                <span>🗓️ Harvested on {activeBatch.harvestDate}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
