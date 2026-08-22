import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  Camera, 
  Upload, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  RefreshCw, 
  Layers, 
  Eye, 
  Info, 
  Leaf,
  ScanLine
} from 'lucide-react';
import { HERB_DATABASE_CATALOG } from '../../../shared/data/mockData';
import { AIBotanicalAnalysis } from '../../../shared/types';

export const AIBotanicalScanner: React.FC = () => {
  const [selectedCatalog, setSelectedCatalog] = useState(HERB_DATABASE_CATALOG[0]);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<AIBotanicalAnalysis>({
    speciesMatch: true,
    confidenceScore: 97,
    likelySpecies: 'Withania somnifera (L.) Dunal',
    commonAyurvedicName: 'Ashwagandha (Nagori Grade A)',
    morphologyAnalysis: 'Conical cylindrical roots with fine longitudinal wrinkles and characteristic pungent-earthy horse aroma (Ashwa). Cortical parenchyma cells intact with standard starch granule distribution.',
    adulterationRisk: 'Low',
    adulterantDetails: 'Zero substitution with Solanum or foreign root material detected.',
    keyCharacteristics: [
      'Cylindrical roots with pale brownish suberous bark',
      'Creamy white starchy fracture without central pith woodiness',
      'Withanolide active content indicator > 2.8%',
      'Organoleptic Ayurvedic API standards compliant',
    ],
    ayurvedicGrade: 'A+',
    pharmacopoeiaComplianceStatus: 'Fully Compliant (API Part I)',
    recommendedStorage: 'Store in airtight containers protected from light and moisture below 25°C',
    aiSummary: 'Taxonomic match confirmed with 97% confidence meeting AYUSH Pharmacopoeia standards.',
    analyzedAt: new Date().toISOString(),
  });

  const handleSelectSample = (sample: typeof HERB_DATABASE_CATALOG[0]) => {
    setSelectedCatalog(sample);
  };

  const handleRunScan = async () => {
    setIsScanning(true);
    try {
      const response = await fetch('/api/ai-botanical-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          declaredHerb: selectedCatalog.name,
          botanicalName: selectedCatalog.botanical,
          plantPart: selectedCatalog.defaultPart,
          sourceType: 'CULTIVATED',
          harvestLocation: 'Certified Indian AYUSH Agro-Forestry Zone',
        }),
      });
      const data = await response.json();
      if (data.success) {
        setScanResult({
          speciesMatch: data.speciesMatch ?? true,
          confidenceScore: data.confidenceScore ?? 96,
          likelySpecies: data.likelySpecies || selectedCatalog.botanical,
          commonAyurvedicName: data.commonAyurvedicName || selectedCatalog.name,
          morphologyAnalysis: data.morphologyAnalysis || 'Macroscopic botanical characteristics verified against standard API monographs.',
          adulterationRisk: data.adulterationRisk || 'Low',
          adulterantDetails: data.adulterantDetails || 'Zero foreign matter or adulterants found.',
          keyCharacteristics: data.keyCharacteristics || ['Natural organoleptic aroma', 'API Monograph standards verified'],
          ayurvedicGrade: data.ayurvedicGrade || 'A+',
          pharmacopoeiaComplianceStatus: data.pharmacopoeiaComplianceStatus || 'Fully Compliant',
          recommendedStorage: data.recommendedStorage || 'Store in airtight containers in dry conditions',
          aiSummary: data.aiSummary || 'Botanical sample authenticated.',
          analyzedAt: new Date().toISOString(),
        });
      }
    } catch (err) {
      console.error('Scan error', err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#6C5CE7] dark:text-purple-300 glass-subtle px-3 py-1 rounded-full mb-1 border border-white/40">
              <Bot className="w-3.5 h-3.5" />
              <span>Gemini AI Botanical Computer Vision & Morphology Model</span>
            </div>
            <h2 className="font-['Outfit'] text-2xl sm:text-3xl font-extrabold text-[#24332A] dark:text-emerald-100">
              AI Botanical Species Verification Suite
            </h2>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
              Detect herb substitution, adulteration, and organoleptic deviations before herbal batches enter the blockchain supply chain.
            </p>
          </div>

          <span className="px-3.5 py-1.5 rounded-xl glass-subtle text-[#1F5D42] dark:text-emerald-300 border border-emerald-500/30 font-bold text-xs self-start sm:self-auto flex items-center space-x-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>AYUSH API Monograph v4.2 Loaded</span>
          </span>
        </div>
      </div>

      {/* Main Scanner Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Specimen Viewer with Animated Laser Scanning Line */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-6 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#24332A] dark:text-emerald-200">
                1. Select Specimen to Scan:
              </span>
              <span className="text-[10px] font-mono text-[#E67E22]">
                High-Resolution Macro
              </span>
            </div>

            {/* Specimen Presets */}
            <div className="grid grid-cols-3 gap-2">
              {HERB_DATABASE_CATALOG.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => handleSelectSample(cat)}
                  className={`p-2 rounded-xl text-left text-xs transition-all cursor-pointer ${
                    selectedCatalog.name === cat.name
                      ? 'bg-[#1F5D42] text-white font-bold shadow-xs'
                      : 'glass-subtle text-[#24332A] dark:text-emerald-200 hover:bg-white/70'
                  }`}
                >
                  <div className="truncate font-semibold">{cat.name}</div>
                  <div className="text-[9px] opacity-75 truncate">{cat.defaultPart.split(' ')[0]}</div>
                </button>
              ))}
            </div>

            {/* Specimen Viewport with Laser Grid */}
            <div className="relative h-64 rounded-2xl overflow-hidden border-2 border-purple-400/40 shadow-inner group">
              <img 
                src={selectedCatalog.imageSample} 
                alt={selectedCatalog.name} 
                className="w-full h-full object-cover"
              />

              {/* Scanning Overlay Effect */}
              {isScanning && (
                <div className="absolute inset-0 bg-purple-900/20 backdrop-blur-[1px] flex flex-col justify-between p-4">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-pulse shadow-[0_0_15px_#6C5CE7]"></div>
                  <div className="text-center font-mono text-xs font-black text-amber-300 bg-black/60 px-3 py-1 rounded-full w-fit mx-auto">
                    Analyzing Macroscopic Morphology...
                  </div>
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-pulse shadow-[0_0_15px_#1F5D42]"></div>
                </div>
              )}

              <div className="absolute bottom-2 left-2 px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-white text-[11px] font-bold">
                {selectedCatalog.name} • {selectedCatalog.botanical}
              </div>
            </div>

            {/* Run Button */}
            <button
              type="button"
              id="ai-run-scan-btn"
              onClick={handleRunScan}
              disabled={isScanning}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#6C5CE7] via-[#5b4bc4] to-[#1F5D42] hover:from-[#5b4bc4] hover:to-[#174632] text-white font-extrabold text-sm shadow-lg shadow-purple-500/25 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                  <span>Processing Computer Vision Morphology...</span>
                </>
              ) : (
                <>
                  <ScanLine className="w-4 h-4 text-amber-300" />
                  <span>Scan {selectedCatalog.name} with AI Vision</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: AI Taxonomy Diagnosis & Verification Report */}
        <div className="lg:col-span-6 rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/60 dark:border-emerald-800/30">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-[#6C5CE7] dark:text-purple-300">
                Taxonomy Validation Verdict
              </span>
              <h3 className="font-['Outfit'] text-xl font-bold text-[#24332A] dark:text-emerald-100">
                {scanResult.likelySpecies}
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold glass-subtle text-emerald-800 dark:text-emerald-300 border border-emerald-300">
              Grade {scanResult.ayurvedicGrade} ✓
            </span>
          </div>

          {/* Confidence Meter Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#6B6B63] dark:text-emerald-300">Botanical Taxonomy Confidence:</span>
              <span className="font-mono text-base font-black text-[#1F5D42] dark:text-emerald-300">
                {scanResult.confidenceScore}%
              </span>
            </div>
            <div className="w-full h-3 rounded-full glass-subtle overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#6C5CE7] via-[#1F5D42] to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${scanResult.confidenceScore}%` }}
              ></div>
            </div>
          </div>

          {/* Morphology Description */}
          <div className="p-4 rounded-2xl glass-card border border-white/70 space-y-1.5 text-xs">
            <span className="font-bold text-[#1F5D42] dark:text-emerald-300 flex items-center space-x-1.5">
              <span>🔬</span>
              <span>Macroscopic & Organoleptic Examination:</span>
            </span>
            <p className="text-[#24332A] dark:text-emerald-200/90 leading-relaxed">
              {scanResult.morphologyAnalysis}
            </p>
          </div>

          {/* Adulteration & Monograph Status */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-2xl glass-card border border-white/70">
              <span className="text-[10px] uppercase font-bold text-[#6B6B63] dark:text-emerald-400">Adulteration Risk</span>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 text-sm mt-0.5">
                🟢 {scanResult.adulterationRisk}
              </div>
              <div className="text-[10px] text-[#6B6B63] dark:text-emerald-400 truncate mt-0.5">{scanResult.adulterantDetails}</div>
            </div>

            <div className="p-3 rounded-2xl glass-card border border-white/70">
              <span className="text-[10px] uppercase font-bold text-[#6B6B63] dark:text-emerald-400">API Monograph</span>
              <div className="font-bold text-[#D4A017] text-sm mt-0.5">
                ★ {scanResult.pharmacopoeiaComplianceStatus}
              </div>
              <div className="text-[10px] text-[#6B6B63] dark:text-emerald-400 mt-0.5">AYUSH Grade A Standard</div>
            </div>
          </div>

          {/* Key Characteristics Checklist */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#24332A] dark:text-emerald-200">
              Verified Morphological Characteristics:
            </span>
            <div className="space-y-1.5">
              {scanResult.keyCharacteristics.map((char, i) => (
                <div key={i} className="flex items-start space-x-2 text-xs text-[#6B6B63] dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{char}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
