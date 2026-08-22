import React, { useState } from 'react';
import { 
  MapPin, 
  Leaf, 
  FlaskConical, 
  Building2, 
  Package, 
  Layers, 
  ExternalLink, 
  CheckCircle2, 
  ShieldCheck, 
  Compass,
  ArrowRight,
  Lock,
  Eye
} from 'lucide-react';
import { HerbBatch } from '../../../shared/types';

interface GeoTraceMapProps {
  batches: HerbBatch[];
  onSelectBatch: (batchId: string) => void;
  onNavigate: (tab: string) => void;
}

export const GeoTraceMap: React.FC<GeoTraceMapProps> = ({
  batches,
  onSelectBatch,
  onNavigate
}) => {
  const [selectedHerbFilter, setSelectedHerbFilter] = useState<string>('ALL');
  const [activeMarkerBatch, setActiveMarkerBatch] = useState<HerbBatch>(batches[0]);

  const filteredBatches = batches.filter(b => {
    if (selectedHerbFilter === 'ALL') return true;
    return b.herbName.toLowerCase().includes(selectedHerbFilter.toLowerCase());
  });

  // Map coordinates relative positions on India canvas (approx coordinates)
  // Lat: 8°N to 35°N, Long: 68°E to 96°E
  const getCanvasCoords = (lat: number, lng: number) => {
    const minLat = 8.0;
    const maxLat = 34.0;
    const minLng = 68.0;
    const maxLng = 94.0;

    const y = 100 - ((lat - minLat) / (maxLat - minLat)) * 88 - 6; // flip Y
    const x = ((lng - minLng) / (maxLng - minLng)) * 88 + 6;

    return { top: `${Math.max(8, Math.min(90, y))}%`, left: `${Math.max(8, Math.min(90, x))}%` };
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#1F5D42] dark:text-emerald-300 glass-subtle px-3 py-1 rounded-full mb-1 border border-white/40">
              <span>🗺️</span>
              <span>National Botanical Geo-Traceability Map</span>
            </div>
            <h2 className="font-['Outfit'] text-2xl sm:text-3xl font-extrabold text-[#24332A] dark:text-emerald-100">
              Pan-India Herb Harvest Coordinates
            </h2>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
              Explore authentic bio-reserve collection zones, high altitude Himalayan valleys, and Western Ghats organic farmlands.
            </p>
          </div>

          {/* Herb Filters */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
            {['ALL', 'Ashwagandha', 'Turmeric', 'Shatavari', 'Brahmi', 'Tulsi'].map((herb) => (
              <button
                key={herb}
                id={`map-herb-filter-${herb}`}
                onClick={() => setSelectedHerbFilter(herb)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedHerbFilter === herb
                    ? 'bg-[#1F5D42] text-white shadow-xs'
                    : 'glass-subtle text-[#6B4F3A] dark:text-emerald-300 hover:bg-white/60'
                }`}
              >
                {herb === 'ALL' ? 'All Herbs' : herb}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Map Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive India Map Canvas */}
        <div className="lg:col-span-8 rounded-[32px] glass-panel border border-white/85 dark:border-emerald-800/40 p-6 shadow-xl relative min-h-[520px] overflow-hidden flex flex-col justify-between">
          {/* Subtle Topographical Pattern */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#1F5D42_1px,transparent_1px)] [background-size:24px_24px]"></div>

          {/* Floating Map Legend */}
          <div className="relative z-20 flex flex-wrap items-center gap-2 p-3 rounded-2xl glass-card border border-white/80 dark:border-emerald-800/30 text-[11px] font-bold text-[#24332A] dark:text-emerald-100 shadow-md">
            <span className="text-[#6B6B63] dark:text-emerald-400 mr-1">Legend:</span>
            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-lg glass-subtle text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
              <span>🌱</span> <span>Collection Point</span>
            </span>
            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-lg glass-subtle text-amber-800 dark:text-amber-300 border border-amber-500/20">
              <span>🧪</span> <span>Quality Lab</span>
            </span>
            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-lg glass-subtle text-orange-800 dark:text-orange-300 border border-orange-500/20">
              <span>⚙️</span> <span>Processing Center</span>
            </span>
            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-lg glass-subtle text-purple-800 dark:text-purple-300 border border-purple-500/20">
              <span>🏭</span> <span>Manufacturer</span>
            </span>
          </div>

          {/* Map Hotspots / Points */}
          <div className="relative z-10 w-full h-[400px] my-auto">
            {/* SVG Connecting Transit Routes */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path
                d="M 280 240 Q 320 280 420 290"
                fill="none"
                stroke="#D4A017"
                strokeWidth="2"
                strokeDasharray="4 4"
                className="opacity-60"
              />
              <path
                d="M 380 90 Q 340 180 280 240"
                fill="none"
                stroke="#1F5D42"
                strokeWidth="2"
                strokeDasharray="4 4"
                className="opacity-60"
              />
              <path
                d="M 520 140 Q 420 200 420 290"
                fill="none"
                stroke="#E67E22"
                strokeWidth="2"
                strokeDasharray="4 4"
                className="opacity-60"
              />
            </svg>

            {/* Interactive Batch Markers */}
            {filteredBatches.map((batch) => {
              const pos = getCanvasCoords(batch.geoLocation.latitude, batch.geoLocation.longitude);
              const isSelected = activeMarkerBatch.id === batch.id;
              return (
                <div
                  key={batch.id}
                  id={`map-marker-${batch.id}`}
                  style={{ top: pos.top, left: pos.left }}
                  onClick={() => setActiveMarkerBatch(batch)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                >
                  {/* Glowing Pulse Ring */}
                  <div className={`relative flex items-center justify-center ${isSelected ? 'scale-125' : 'hover:scale-110'} transition-transform`}>
                    <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-emerald-400 opacity-60"></span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg border-2 ${
                      isSelected 
                        ? 'bg-[#E67E22] border-white scale-110 ring-4 ring-[#E67E22]/30' 
                        : 'bg-[#1F5D42] border-amber-200'
                    }`}>
                      <MapPin className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Marker Floating Label */}
                  <div className={`absolute left-1/2 transform -translate-x-1/2 mt-1 px-2.5 py-0.5 rounded-lg text-[10px] font-bold whitespace-nowrap shadow-md transition-all ${
                    isSelected
                      ? 'bg-[#1F5D42] text-white'
                      : 'glass-card text-[#24332A] dark:text-emerald-100 group-hover:bg-[#1F5D42] group-hover:text-white'
                  }`}>
                    {batch.herbName.split(' ')[0]} ({batch.geoLocation.state.split(' ')[0]})
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Satellite Info Bar */}
          <div className="relative z-20 flex items-center justify-between text-[11px] text-[#6B6B63] dark:text-emerald-400 font-mono pt-2 border-t border-white/60 dark:border-emerald-800/30">
            <span>📡 ISRO Bhuvan & GPS Ground Station Connected</span>
            <span className="font-bold text-[#1F5D42] dark:text-emerald-300">Coverage: 100% Verified Origins</span>
          </div>
        </div>

        {/* Selected Batch Details Card */}
        <div className="lg:col-span-4 rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/60 dark:border-emerald-800/30">
            <span className="text-xs font-mono font-bold text-[#1F5D42] dark:text-emerald-300 glass-subtle px-2.5 py-1 rounded-lg border border-emerald-400/30">
              {activeMarkerBatch.id}
            </span>
            <span className="text-[11px] font-bold text-[#D4A017] flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Geo-Tag Verified</span>
            </span>
          </div>

          {/* Herb Photo & Name */}
          <div className="space-y-3">
            <div className="h-36 rounded-2xl overflow-hidden glass-subtle border border-white/60 relative">
              <img 
                src={activeMarkerBatch.images[0] || 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500'} 
                alt={activeMarkerBatch.herbName} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold">
                {activeMarkerBatch.sourceType === 'CULTIVATED' ? '🌱 Cultivated' : '🌿 Wild Forest'}
              </div>
            </div>

            <div>
              <h3 className="font-['Outfit'] text-xl font-bold text-[#24332A] dark:text-emerald-50">
                {activeMarkerBatch.herbName}
              </h3>
              <p className="text-xs italic text-[#6B6B63] dark:text-emerald-400">
                {activeMarkerBatch.botanicalName}
              </p>
            </div>
          </div>

          {/* Location & GPS Info */}
          <div className="space-y-2 text-xs text-[#6B6B63] dark:text-emerald-300/90 py-3 border-y border-white/60 dark:border-emerald-800/30">
            <div className="flex items-center justify-between">
              <span className="font-medium">📍 Origin Region:</span>
              <span className="font-bold text-[#24332A] dark:text-emerald-100">
                {activeMarkerBatch.geoLocation.locationName}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">🗺️ State / Zone:</span>
              <span className="font-bold text-[#24332A] dark:text-emerald-100">
                {activeMarkerBatch.geoLocation.state}, India
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">🌐 Coordinates:</span>
              <span className="font-mono font-bold text-[#1F5D42] dark:text-emerald-300">
                {activeMarkerBatch.geoLocation.latitude}° N, {activeMarkerBatch.geoLocation.longitude}° E
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">⛰️ Elevation:</span>
              <span className="font-mono text-[#D4A017] font-bold">
                {activeMarkerBatch.geoLocation.elevationMeters || 580} m MSL
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">👨🌾 Farmer / FPO:</span>
              <span className="font-semibold text-[#24332A] dark:text-emerald-100">
                {activeMarkerBatch.farmer.name}
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2 pt-2">
            <button
              id="map-verify-batch-btn"
              onClick={() => {
                onSelectBatch(activeMarkerBatch.id);
                onNavigate('consumer');
              }}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#E67E22] to-[#F39C4A] hover:from-[#d35400] hover:to-[#E67E22] text-white font-bold text-xs shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>Inspect Full Consumer QR Story</span>
            </button>

            <button
              id="map-view-blockchain-btn"
              onClick={() => {
                onSelectBatch(activeMarkerBatch.id);
                onNavigate('blockchain');
              }}
              className="w-full py-2.5 rounded-2xl glass-subtle text-[#6C5CE7] dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-bold text-xs flex items-center justify-center space-x-1.5 hover:bg-white/60 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Inspect Blockchain Hashes ({activeMarkerBatch.blockchainLedger.length} Blocks)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
