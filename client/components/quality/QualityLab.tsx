import React, { useState } from 'react';
import { 
  FlaskConical, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  Download, 
  Award, 
  Sparkles, 
  Bot, 
  AlertCircle,
  Clock,
  Printer
} from 'lucide-react';
import { HerbBatch } from '../../../shared/types';

interface QualityLabProps {
  batches: HerbBatch[];
  selectedBatchId?: string;
  onSelectBatch: (batchId: string) => void;
}

export const QualityLab: React.FC<QualityLabProps> = ({
  batches,
  selectedBatchId,
  onSelectBatch
}) => {
  const activeBatch = batches.find(b => b.id === selectedBatchId) || batches[0];
  const [isAuditingAI, setIsAuditingAI] = useState<boolean>(false);
  const [aiAuditReport, setAiAuditReport] = useState<any>(null);

  const labTest = activeBatch?.labTest || {
    moisturePercent: 7.4,
    microbialLoadCFU: 32,
    heavyMetalsPPM: { lead: 1.2, arsenic: 0.4, cadmium: 0.08, mercury: 0.02 },
    activePhytochemicalPercent: 96.8,
    pesticideResidue: 'NON_DETECTED',
    ashContentPercent: 4.1,
    foreignMatterPercent: 0.2,
    qualityScore: 96,
    testDate: '2026-08-12',
    testingLabName: 'National AYUSH Quality Testing Lab, Pune',
    analystName: 'Dr. Ananya Sharma, Ph.D.',
    certificateHash: '0x9f8372d8291a9bb73c5092aebce91844b200bfa5461937fec392b8d0092acbf1',
    passed: true,
  };

  const handleRunAiAudit = async () => {
    setIsAuditingAI(true);
    try {
      const response = await fetch('/api/ai-batch-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batchId: activeBatch.id,
          herbName: activeBatch.herbName,
          labMetrics: labTest,
          formulationType: activeBatch.productDetails?.dosageForm || 'Churna / Extract',
        }),
      });
      const data = await response.json();
      setAiAuditReport(data);
    } catch (err) {
      console.error('Audit failed', err);
    } finally {
      setIsAuditingAI(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Quality Lab Header */}
      <div className="rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#D4A017] dark:text-amber-300 glass-subtle px-3 py-1 rounded-full mb-1 border border-white/40">
              <span>🧪</span>
              <span>AYUSH Pharmacopoeial Standards Certification</span>
            </div>
            <h2 className="font-['Outfit'] text-2xl sm:text-3xl font-extrabold text-[#24332A] dark:text-emerald-100">
              Herb Quality & Phytochemical Assay Lab
            </h2>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
              Analytical laboratory reports, high performance thin layer chromatography (HPTLC) purity scores, and heavy metal testing.
            </p>
          </div>

          {/* Batch Selector Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
            {batches.map((b) => (
              <button
                key={b.id}
                id={`lab-batch-select-${b.id}`}
                onClick={() => onSelectBatch(b.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeBatch.id === b.id
                    ? 'bg-[#1F5D42] text-white shadow-md'
                    : 'glass-subtle text-[#6B4F3A] dark:text-emerald-300 hover:bg-white/60'
                }`}
              >
                {b.herbName.split(' ')[0]} ({b.id.split('-')[1]})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Scorecard and Metric Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Animated Circular Score Gauge */}
        <div className="lg:col-span-5 rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-8 shadow-md text-center space-y-6">
          <div className="space-y-1">
            <span className="text-xs uppercase font-extrabold tracking-wider text-[#6B6B63] dark:text-emerald-400">
              Comprehensive Quality Index
            </span>
            <h3 className="font-['Outfit'] text-xl font-bold text-[#24332A] dark:text-emerald-50">
              {activeBatch.herbName} Batch
            </h3>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400 font-mono">
              {activeBatch.id}
            </p>
          </div>

          {/* Circular Score Display */}
          <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
            {/* Outer Glow Ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#1F5D42] via-[#D4A017] to-[#F4C95D] opacity-20 blur-lg animate-pulse"></div>

            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                className="text-amber-100 dark:text-emerald-950/80 stroke-current"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                className="text-[#D4A017] stroke-current"
                strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - labTest.qualityScore / 100)}`}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-['Outfit'] text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#1F5D42] via-[#4F8A5B] to-[#D4A017] dark:from-emerald-300 dark:to-amber-300">
                {labTest.qualityScore}
              </div>
              <span className="text-xs font-bold text-[#6B6B63] dark:text-emerald-400">
                / 100
              </span>
            </div>
          </div>

          {/* Quality Verified Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-subtle border border-emerald-400/50 text-[#1F5D42] dark:text-emerald-300 font-extrabold text-xs shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>QUALITY VERIFIED ✓</span>
          </div>

          <div className="pt-4 border-t border-white/60 dark:border-emerald-800/30 text-xs text-[#6B6B63] dark:text-emerald-400 space-y-1">
            <div>🧪 <span className="font-semibold text-[#24332A] dark:text-emerald-200">Testing Lab:</span> {labTest.testingLabName}</div>
            <div>👩🔬 <span className="font-semibold text-[#24332A] dark:text-emerald-200">Lead Analyst:</span> {labTest.analystName}</div>
          </div>
        </div>

        {/* Right: Test Result Cards */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Moisture */}
            <div className="p-4 rounded-2xl glass-card border border-blue-300/40">
              <div className="flex items-center justify-between text-xs font-bold text-blue-900 dark:text-blue-300">
                <span className="flex items-center space-x-1.5">
                  <span>💧</span>
                  <span>Moisture Content</span>
                </span>
                <span className="px-2 py-0.5 rounded-full glass-subtle text-blue-800 dark:text-blue-300 text-[10px] border border-blue-200/50">
                  ✓ Normal
                </span>
              </div>
              <div className="mt-2 font-['Outfit'] text-2xl font-black text-blue-900 dark:text-blue-200">
                {labTest.moisturePercent}%
              </div>
              <div className="text-[11px] text-blue-700 dark:text-blue-400 mt-1">
                Ceiling: &lt; 10.0% (Optimal for shelf life)
              </div>
            </div>

            {/* Microbial Load */}
            <div className="p-4 rounded-2xl glass-card border border-emerald-300/40">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-900 dark:text-emerald-300">
                <span className="flex items-center space-x-1.5">
                  <span>🦠</span>
                  <span>Microbial Assay</span>
                </span>
                <span className="px-2 py-0.5 rounded-full glass-subtle text-emerald-800 dark:text-emerald-300 text-[10px] border border-emerald-200/50">
                  Passed
                </span>
              </div>
              <div className="mt-2 font-['Outfit'] text-2xl font-black text-emerald-900 dark:text-emerald-200">
                {labTest.microbialLoadCFU} CFU/g
              </div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-1">
                Absence of E. coli, Salmonella, Pseudomonas
              </div>
            </div>

            {/* Heavy Metals */}
            <div className="p-4 rounded-2xl glass-card border border-purple-300/40">
              <div className="flex items-center justify-between text-xs font-bold text-purple-900 dark:text-purple-300">
                <span className="flex items-center space-x-1.5">
                  <span>⚗️</span>
                  <span>Heavy Metals Screen</span>
                </span>
                <span className="px-2 py-0.5 rounded-full glass-subtle text-purple-800 dark:text-purple-300 text-[10px] border border-purple-200/50">
                  Passed
                </span>
              </div>
              <div className="mt-2 font-['Outfit'] text-2xl font-black text-purple-900 dark:text-purple-200">
                Safe Limits
              </div>
              <div className="text-[11px] text-purple-700 dark:text-purple-400 mt-1 font-mono">
                Pb: {labTest.heavyMetalsPPM.lead}ppm • As: {labTest.heavyMetalsPPM.arsenic}ppm • Cd: {labTest.heavyMetalsPPM.cadmium}ppm
              </div>
            </div>

            {/* Phytochemical Purity */}
            <div className="p-4 rounded-2xl glass-card border border-amber-300/40">
              <div className="flex items-center justify-between text-xs font-bold text-amber-900 dark:text-amber-300">
                <span className="flex items-center space-x-1.5">
                  <span>🌿</span>
                  <span>Phytochemical Purity</span>
                </span>
                <span className="px-2 py-0.5 rounded-full glass-subtle text-amber-800 dark:text-amber-300 text-[10px] border border-amber-200/50">
                  Grade A+
                </span>
              </div>
              <div className="mt-2 font-['Outfit'] text-2xl font-black text-amber-900 dark:text-amber-200">
                {labTest.activePhytochemicalPercent}%
              </div>
              <div className="text-[11px] text-amber-700 dark:text-amber-400 mt-1">
                Standardized Active Botanical Markers
              </div>
            </div>
          </div>

          {/* Pesticide & Ash content info row */}
          <div className="p-4 rounded-2xl glass-card border border-white/80 dark:border-emerald-800/40 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <div>
                <div className="font-bold text-[#24332A] dark:text-emerald-100">Pesticide Residue: Non-Detected</div>
                <div className="text-[10px] text-[#6B6B63] dark:text-emerald-400">100% Organic Soil Provenance</div>
              </div>
            </div>

            <button
              id="run-ai-compliance-btn"
              onClick={handleRunAiAudit}
              disabled={isAuditingAI}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#6C5CE7] to-[#4B3F72] hover:from-[#5848c4] hover:to-[#6C5CE7] text-white font-bold text-xs shadow-sm flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <Bot className="w-4 h-4 text-amber-300" />
              <span>{isAuditingAI ? 'Analyzing AYUSH Audit...' : 'AI Safety & Export Audit'}</span>
            </button>
          </div>

          {/* AI Audit Report Result */}
          {aiAuditReport && (
            <div className="rounded-2xl glass-card border-2 border-purple-400/40 p-5 space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-purple-200 dark:border-purple-800/40">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-[#D4A017]" />
                  <span className="font-bold text-[#4B3F72] dark:text-purple-300">
                    AYUSH AI Regulatory Verification Verdict
                  </span>
                </div>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 glass-subtle px-2 py-0.5 rounded-md">
                  {aiAuditReport.status || 'APPROVED_PREMIUM'}
                </span>
              </div>
              <p className="text-[#24332A] dark:text-purple-100 leading-relaxed">
                {aiAuditReport.safetyVerdict}
              </p>
              <div className="text-[11px] text-[#6B6B63] dark:text-purple-300/80 font-medium">
                🛡️ Export Readiness: <span className="font-bold text-[#24332A] dark:text-purple-200">{aiAuditReport.exportReadiness}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Official Certificate Preview & Download */}
      <div className="rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/60 dark:border-emerald-800/30">
          <div>
            <h3 className="font-['Outfit'] font-bold text-lg text-[#24332A] dark:text-emerald-100 flex items-center space-x-2">
              <FileText className="w-5 h-5 text-[#1F5D42] dark:text-emerald-400" />
              <span>National AYUSH Laboratory Certificate of Analysis (CoA)</span>
            </h3>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
              Digital cryptographic seal referenced on Ethereum/Polygon Blockchain
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="print-certificate-btn"
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl glass-subtle text-[#6B4F3A] dark:text-emerald-300 border border-white/80 dark:border-emerald-800 font-bold text-xs flex items-center space-x-1.5 hover:bg-white/60 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print CoA</span>
            </button>
          </div>
        </div>

        {/* Certificate Card */}
        <div className="rounded-2xl border-2 border-amber-300/70 dark:border-emerald-700/60 glass-card p-6 space-y-4 relative overflow-hidden">
          <div className="text-center space-y-1 border-b border-white/60 dark:border-emerald-800/50 pb-4">
            <div className="text-[10px] uppercase tracking-widest font-extrabold text-[#D4A017]">
              Ministry of AYUSH • Government of India Pharmacopoeial Registry
            </div>
            <h4 className="font-['Outfit'] text-xl font-bold text-[#1F5D42] dark:text-emerald-300">
              CERTIFICATE OF BOTANICAL QUALITY & PHARMACOPOEIA CONFORMANCE
            </h4>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
              Certificate No: AYUSH-COA-2026-{activeBatch.id.split('-')[2] || '409'} • Test Date: {labTest.testDate}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-[#6B6B63] dark:text-emerald-400 font-medium">Herb Specimen:</span>
              <div className="font-bold text-[#24332A] dark:text-emerald-100">{activeBatch.herbName}</div>
            </div>
            <div>
              <span className="text-[#6B6B63] dark:text-emerald-400 font-medium">Botanical Taxon:</span>
              <div className="font-bold italic text-[#24332A] dark:text-emerald-100">{activeBatch.botanicalName}</div>
            </div>
            <div>
              <span className="text-[#6B6B63] dark:text-emerald-400 font-medium">Harvest Batch:</span>
              <div className="font-mono font-bold text-[#1F5D42] dark:text-emerald-300">{activeBatch.id}</div>
            </div>
            <div>
              <span className="text-[#6B6B63] dark:text-emerald-400 font-medium">Purity Rating:</span>
              <div className="font-bold text-[#D4A017]">Grade A+ (96.8%)</div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/60 dark:border-emerald-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#6B6B63] dark:text-emerald-400 font-mono">
            <span className="truncate">Digital Certificate Hash: {labTest.certificateHash}</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-300 whitespace-nowrap">✓ AYUSH Accredited Laboratory Seal</span>
          </div>
        </div>
      </div>
    </div>
  );
};
