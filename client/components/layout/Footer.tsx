import React from 'react';
import { Leaf, ShieldCheck, Heart, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-16 border-t border-white/80 dark:border-emerald-900/40 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#1F5D42] text-white flex items-center justify-center shadow-sm">
                <Leaf className="w-5 h-5 text-emerald-300" />
              </div>
              <span className="font-['Outfit'] font-extrabold text-xl text-[#1F5D42] dark:text-emerald-300">
                AyurTrace <span className="text-[#E67E22]">Chain</span>
              </span>
            </div>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400/90 leading-relaxed max-w-sm">
              Empowering farmers, Ayurvedic manufacturers, and consumers through cryptographic traceability, geo-fenced bio-reserve provenance, and real-time AI botanical species validation.
            </p>
            <div className="flex items-center space-x-2 text-xs text-[#1F5D42] dark:text-emerald-300 font-bold glass-subtle w-fit px-3 py-1.5 rounded-full border border-emerald-500/20">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Ayurvedic Pharmacopoeia of India (API) Compliant</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-['Outfit'] font-bold text-xs uppercase tracking-wider text-[#24332A] dark:text-emerald-200">
              Supply Chain Portal
            </h4>
            <ul className="space-y-2 text-xs text-[#6B6B63] dark:text-emerald-400">
              <li>
                <button onClick={() => onNavigate('dashboard')} className="hover:text-[#1F5D42] dark:hover:text-emerald-300 transition-colors cursor-pointer">
                  Supply Chain Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('register')} className="hover:text-[#1F5D42] dark:hover:text-emerald-300 transition-colors cursor-pointer">
                  Farmer Batch Registration
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quality')} className="hover:text-[#1F5D42] dark:hover:text-emerald-300 transition-colors cursor-pointer">
                  Phytochemical Assay Lab
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('map')} className="hover:text-[#1F5D42] dark:hover:text-emerald-300 transition-colors cursor-pointer">
                  Pan-India Geo-Trace Map
                </button>
              </li>
            </ul>
          </div>

          {/* Verification & Trust */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-['Outfit'] font-bold text-xs uppercase tracking-wider text-[#24332A] dark:text-emerald-200">
              Consumer Trust & Ledger
            </h4>
            <ul className="space-y-2 text-xs text-[#6B6B63] dark:text-emerald-400">
              <li>
                <button onClick={() => onNavigate('consumer')} className="hover:text-[#1F5D42] dark:hover:text-emerald-300 transition-colors cursor-pointer">
                  Mobile QR Provenance Verification
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blockchain')} className="hover:text-[#1F5D42] dark:hover:text-emerald-300 transition-colors cursor-pointer">
                  SHA-256 Blockchain Explorer
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('scanner')} className="hover:text-[#1F5D42] dark:hover:text-emerald-300 transition-colors cursor-pointer">
                  AI Botanical Morphology Vision
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/60 dark:border-emerald-900/30 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6B6B63] dark:text-emerald-400/80 gap-3">
          <div>
            © 2026 AyurTrace Chain • National Ayurvedic Traceability Initiative
          </div>
          <div className="flex items-center space-x-1">
            <span>Preserving Indian Ayurvedic Botanical Heritage</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
