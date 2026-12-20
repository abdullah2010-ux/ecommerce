import React, { useState } from 'react';
import { Database, CheckCircle2, AlertCircle, RefreshCw, X, ChevronUp, Layers } from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';
import { seedSupabaseDatabase } from '../../services/productService';

export const SupabaseStatusWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSeed = async () => {
    setIsSeeding(true);
    setSeedResult(null);
    const result = await seedSupabaseDatabase();
    setSeedResult(result);
    setIsSeeding(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Minimized Pill */}
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="px-3.5 py-2 rounded-full bg-black text-white text-xs font-semibold tracking-wider uppercase shadow-xl hover:bg-neutral-800 transition-all flex items-center gap-2 border border-white/20"
        >
          <Database size={14} className={isSupabaseConfigured ? 'text-emerald-400' : 'text-amber-400'} />
          <span className="hidden sm:inline">Supabase</span>
          <span
            className={`w-2 h-2 rounded-full ${
              isSupabaseConfigured ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
        </button>
      ) : (
        /* Expanded Status Panel */
        <div className="w-80 bg-black text-white p-5 rounded-2xl shadow-2xl border border-white/15 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Database size={16} className={isSupabaseConfigured ? 'text-emerald-400' : 'text-amber-400'} />
              <h4 className="font-serif-display text-sm font-semibold">Supabase Integration</h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-neutral-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <div className="space-y-2 text-xs text-neutral-300 font-light">
            <div className="flex items-center justify-between">
              <span>Status:</span>
              <span className={`font-semibold flex items-center gap-1 ${isSupabaseConfigured ? 'text-emerald-400' : 'text-amber-400'}`}>
                {isSupabaseConfigured ? (
                  <>
                    <CheckCircle2 size={12} />
                    Connected
                  </>
                ) : (
                  <>
                    <AlertCircle size={12} />
                    Fallback Mode
                  </>
                )}
              </span>
            </div>

            <div className="text-[11px] text-neutral-400 leading-relaxed pt-1">
              {isSupabaseConfigured ? (
                'Connected to your Supabase PostgreSQL instance via @supabase/supabase-js.'
              ) : (
                'Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to environment secrets to sync directly.'
              )}
            </div>
          </div>

          {isSupabaseConfigured && (
            <div className="pt-2 border-t border-white/10 space-y-2">
              <button
                onClick={handleSeed}
                disabled={isSeeding}
                className="w-full py-2 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 border border-white/10"
              >
                <RefreshCw size={12} className={isSeeding ? 'animate-spin' : ''} />
                <span>{isSeeding ? 'Seeding Tables...' : 'Seed Catalogue To Supabase'}</span>
              </button>

              {seedResult && (
                <div
                  className={`p-2.5 rounded text-[11px] font-medium leading-normal ${
                    seedResult.success
                      ? 'bg-emerald-950/80 text-emerald-200 border border-emerald-800'
                      : 'bg-rose-950/80 text-rose-200 border border-rose-800'
                  }`}
                >
                  {seedResult.message}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
