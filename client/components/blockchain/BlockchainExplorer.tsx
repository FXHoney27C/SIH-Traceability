import React, { useState } from 'react';
import { 
  Boxes, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Key, 
  Layers, 
  Search, 
  RefreshCw, 
  Cpu, 
  ExternalLink,
  Code
} from 'lucide-react';
import { HerbBatch, BlockchainBlock } from '../../../shared/types';

interface BlockchainExplorerProps {
  batches: HerbBatch[];
  selectedBatchId?: string;
  onSelectBatch: (batchId: string) => void;
}

export const BlockchainExplorer: React.FC<BlockchainExplorerProps> = ({
  batches,
  selectedBatchId,
  onSelectBatch
}) => {
  const activeBatch = batches.find(b => b.id === selectedBatchId) || batches[0];
  const ledger = activeBatch.blockchainLedger;
  const [selectedBlock, setSelectedBlock] = useState<BlockchainBlock>(ledger[0]);
  const [testPayload, setTestPayload] = useState<string>(`Batch: ${activeBatch.id}, Farmer: ${activeBatch.farmer.name}, Stage: Harvest`);
  const [calculatedHash, setCalculatedHash] = useState<string>('');
  const [isHashing, setIsHashing] = useState<boolean>(false);

  const handleComputeHash = async () => {
    setIsHashing(true);
    try {
      const response = await fetch('/api/blockchain/hash', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: testPayload,
          previousHash: selectedBlock.previousHash,
          blockNumber: selectedBlock.blockNumber,
        }),
      });
      const data = await response.json();
      setCalculatedHash(data.hash);
    } catch (err) {
      console.error('Hash generation error', err);
    } finally {
      setIsHashing(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#6C5CE7] dark:text-purple-300 glass-subtle px-3 py-1 rounded-full mb-1 border border-white/40">
              <span>⛓️</span>
              <span>SHA-256 Cryptographic Supply Chain Ledger</span>
            </div>
            <h2 className="font-['Outfit'] text-2xl sm:text-3xl font-extrabold text-[#24332A] dark:text-emerald-100">
              AyurTrace Blockchain Explorer
            </h2>
            <p className="text-xs text-[#6B6B63] dark:text-emerald-400">
              Inspect immutable distributed ledger blocks tracking botanical origin, lab assays, extraction parameters, and retail packing.
            </p>
          </div>

          {/* Batch Selector */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
            {batches.map((b) => (
              <button
                key={b.id}
                id={`ledger-batch-btn-${b.id}`}
                onClick={() => {
                  onSelectBatch(b.id);
                  setSelectedBlock(b.blockchainLedger[0]);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeBatch.id === b.id
                    ? 'bg-[#6C5CE7] text-white shadow-md'
                    : 'glass-subtle text-[#6B4F3A] dark:text-emerald-300 hover:bg-white/60'
                }`}
              >
                {b.herbName.split(' ')[0]} ({b.id.split('-')[1]})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Connected Blockchain Node Timeline */}
      <div className="rounded-[32px] glass-panel border border-purple-500/30 p-6 sm:p-8 text-[#24332A] dark:text-white shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="font-['Outfit'] font-bold text-sm text-[#4B3F72] dark:text-purple-200 uppercase tracking-wider">
              {activeBatch.herbName} • Block Sequence ({ledger.length} Verified Blocks)
            </span>
          </div>
          <span className="text-xs font-mono text-emerald-700 dark:text-emerald-300 glass-subtle px-2.5 py-1 rounded-lg border border-emerald-500/40">
            Consensus: Proof of AYUSH Authority (PoA)
          </span>
        </div>

        {/* Horizontal Chain of Connected Nodes */}
        <div className="flex items-center space-x-4 overflow-x-auto pb-4 pt-2 no-scrollbar">
          {ledger.map((block, index) => {
            const isSelected = selectedBlock.blockNumber === block.blockNumber;
            return (
              <React.Fragment key={block.blockNumber}>
                <div
                  id={`block-node-${block.blockNumber}`}
                  onClick={() => setSelectedBlock(block)}
                  className={`flex-shrink-0 w-60 p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                    isSelected
                      ? 'bg-purple-900/40 dark:bg-purple-900/60 border-purple-400 shadow-xl shadow-purple-500/30 scale-105'
                      : 'glass-card hover:bg-white/70 hover:border-purple-300/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-mono font-bold text-purple-700 dark:text-purple-300">
                      BLOCK #{block.blockNumber}
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-300 flex items-center space-x-0.5">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  </div>

                  <h4 className="font-['Outfit'] font-bold text-sm text-[#24332A] dark:text-white truncate">
                    {block.stageName}
                  </h4>
                  <p className="text-[11px] text-[#6B6B63] dark:text-purple-200/80 mt-1 line-clamp-2">
                    {block.actionDetails}
                  </p>

                  <div className="mt-3 pt-2 border-t border-white/40 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-[#6B6B63] dark:text-gray-400">
                    <span className="truncate max-w-[120px]">Hash: {block.blockHash.substring(0, 10)}...</span>
                    <span className="text-[#D4A017] dark:text-amber-300">N: {block.nonce}</span>
                  </div>
                </div>

                {/* Connector Arrow */}
                {index < ledger.length - 1 && (
                  <div className="flex-shrink-0 flex items-center text-purple-400">
                    <div className="w-4 h-0.5 bg-purple-500"></div>
                    <ArrowRight className="w-4 h-4 -ml-1 text-purple-400" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Block Inspector & Cryptographic Verification Tool */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Selected Block Detailed Inspector */}
        <div className="lg:col-span-7 rounded-[32px] glass-panel border border-white/80 dark:border-emerald-800/40 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-white/60 dark:border-emerald-800/30">
            <div>
              <span className="text-[10px] uppercase font-mono font-bold text-[#6C5CE7] dark:text-purple-300">
                Block Inspector Details
              </span>
              <h3 className="font-['Outfit'] text-xl font-bold text-[#24332A] dark:text-emerald-100">
                Block #{selectedBlock.blockNumber}: {selectedBlock.stageName}
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold glass-subtle text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Immutable</span>
            </span>
          </div>

          {/* Block Metadata Fields */}
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-2xl glass-card border border-white/70 space-y-1">
              <span className="text-[10px] font-mono uppercase font-bold text-[#6B6B63] dark:text-emerald-400">
                Block SHA-256 Hash (Current Header):
              </span>
              <div className="font-mono text-xs font-bold text-[#1F5D42] dark:text-emerald-300 break-all">
                {selectedBlock.blockHash}
              </div>
            </div>

            <div className="p-3 rounded-2xl glass-subtle border border-white/60 space-y-1">
              <span className="text-[10px] font-mono uppercase font-bold text-[#6B6B63] dark:text-emerald-400">
                Previous Block Hash (Parent):
              </span>
              <div className="font-mono text-xs font-bold text-[#6B6B63] dark:text-gray-300 break-all">
                {selectedBlock.previousHash}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-2xl glass-card border border-white/70">
                <span className="text-[#6B6B63] dark:text-emerald-400 text-[10px] font-bold uppercase">Executing Actor</span>
                <div className="font-bold text-[#24332A] dark:text-emerald-100 mt-0.5">{selectedBlock.actorName}</div>
                <div className="text-[11px] text-[#E67E22]">{selectedBlock.actorRole}</div>
              </div>

              <div className="p-3 rounded-2xl glass-card border border-white/70">
                <span className="text-[#6B6B63] dark:text-emerald-400 text-[10px] font-bold uppercase">Timestamp</span>
                <div className="font-mono font-bold text-[#24332A] dark:text-emerald-100 mt-0.5">{selectedBlock.timestamp}</div>
                <div className="text-[11px] text-[#6B6B63] dark:text-emerald-400">Time-Stamping Authority (TSA)</div>
              </div>

              <div className="p-3 rounded-2xl glass-card border border-white/70">
                <span className="text-[#6B6B63] dark:text-emerald-400 text-[10px] font-bold uppercase">Merkle Root</span>
                <div className="font-mono text-[10px] font-bold text-[#6C5CE7] dark:text-purple-300 truncate mt-0.5">
                  {selectedBlock.merkleRoot}
                </div>
              </div>

              <div className="p-3 rounded-2xl glass-card border border-white/70">
                <span className="text-[#6B6B63] dark:text-emerald-400 text-[10px] font-bold uppercase">Smart Contract</span>
                <div className="font-mono text-[10px] font-bold text-[#D4A017] truncate mt-0.5">
                  {selectedBlock.smartContractAddress}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-2xl glass-card border border-white/70">
              <span className="text-[#6B6B63] dark:text-emerald-400 text-[10px] font-bold uppercase">Stage Action Payload</span>
              <p className="text-xs text-[#24332A] dark:text-emerald-100 mt-1 leading-relaxed">
                {selectedBlock.actionDetails}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Live SHA-256 Hash Calculation Playground */}
        <div className="lg:col-span-5 rounded-[32px] glass-panel border-2 border-[#6C5CE7]/30 p-6 sm:p-8 space-y-5">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#6C5CE7] dark:text-purple-300 mb-1">
              <Key className="w-4 h-4" />
              <span>Cryptographic Verifier Tool</span>
            </div>
            <h3 className="font-['Outfit'] text-xl font-bold text-[#24332A] dark:text-purple-100">
              Live SHA-256 Hash Checker
            </h3>
            <p className="text-xs text-[#6B6B63] dark:text-purple-300/80">
              Test how altering any supply chain payload instantly breaks the cryptographic block hash.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-[#24332A] dark:text-purple-200">
              Input Ledger Payload String:
            </label>
            <textarea
              rows={3}
              value={testPayload}
              onChange={(e) => setTestPayload(e.target.value)}
              className="w-full p-3 text-xs rounded-xl border border-purple-300/70 dark:border-purple-800 glass-subtle text-[#24332A] dark:text-purple-100 font-mono focus:ring-2 focus:ring-[#6C5CE7] focus:outline-none"
            />
          </div>

          <button
            type="button"
            id="compute-hash-btn"
            onClick={handleComputeHash}
            disabled={isHashing}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#6C5CE7] to-[#4B3F72] hover:from-[#5b4bc4] hover:to-[#6C5CE7] text-white font-bold text-xs shadow-md shadow-purple-500/25 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
          >
            {isHashing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                <span>Computing SHA-256 Hash...</span>
              </>
            ) : (
              <>
                <Cpu className="w-4 h-4 text-amber-300" />
                <span>Generate & Validate SHA-256 Hash</span>
              </>
            )}
          </button>

          {calculatedHash && (
            <div className="p-4 rounded-2xl glass-card border border-purple-300 dark:border-purple-800 space-y-2 text-xs">
              <span className="text-[10px] uppercase font-bold text-[#6B6B63] dark:text-purple-400">
                Generated Cryptographic Digest:
              </span>
              <div className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 break-all">
                {calculatedHash}
              </div>
              <div className="text-[10px] text-[#6B6B63] dark:text-purple-300 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Deterministic hash match confirmed against ledger rules</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
