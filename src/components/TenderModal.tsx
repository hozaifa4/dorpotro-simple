import { X, ExternalLink, ShieldCheck, Building2, FileText } from 'lucide-react';
import type { Tender } from '../types';

interface TenderModalProps {
  tender: Tender | null;
  onClose: () => void;
}

export default function TenderModal({ tender, onClose }: TenderModalProps) {
  if (!tender) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn" onClick={onClose}>
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 p-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">
                Tender ID: {tender.id}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {tender.procurementMethod} &bull; {tender.budgetType}
              </span>
            </div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {tender.packageDescription || tender.briefDescription}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-4 text-xs">
          
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Document Price</div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">৳ {tender.documentPrice.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Security Amount</div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">৳ {tender.securityAmount.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Estimated Cost</div>
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{tender.estimatedCost || 'Rate Contract'}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">District</div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">{tender.procuringDistrict || 'Dhaka'}</div>
            </div>
          </div>

          {/* Department Info */}
          <div className="space-y-1.5 bg-slate-50/50 dark:bg-slate-800/30 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold">
              <Building2 size={15} className="text-emerald-500" />
              <span>{tender.organization} ({tender.ministry})</span>
            </div>
            <div className="text-slate-500 dark:text-slate-400 pl-6">
              Procuring Entity: <strong>{tender.procuringEntity}</strong>
            </div>
          </div>

          {/* Scope & Description */}
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5 text-xs">
              <FileText size={14} className="text-emerald-500" />
              Package Description & Scope
            </h4>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800">
              {tender.briefDescription || tender.packageDescription}
            </p>
          </div>

          {/* Eligibility Criteria */}
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5 text-xs">
              <ShieldCheck size={14} className="text-emerald-500" />
              Eligibility of Tenderer
            </h4>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-emerald-500/5 border border-emerald-500/20 p-3 rounded-xl">
              {tender.eligibility}
            </p>
          </div>

          {/* Official Inviter Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800">
            <div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase">Official Inviting Tender</div>
              <div className="font-bold text-slate-800 dark:text-slate-200">{tender.officialInviter} ({tender.officialDesignation})</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase">Inviter Address</div>
              <div className="font-medium text-slate-700 dark:text-slate-300">{tender.officialAddress}</div>
            </div>
          </div>

          {/* Dates */}
          <div className="flex items-center justify-between text-slate-500 border-t border-slate-200 dark:border-slate-800 pt-3">
            <div>
              <span className="text-slate-400">Published:</span> <strong>{tender.publicationDate}</strong>
            </div>
            <div>
              <span className="text-slate-400">Selling Deadline:</span> <strong>{tender.documentLastSellingDate}</strong>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2 bg-slate-50/50 dark:bg-slate-900/50">
          <button 
            onClick={onClose}
            className="px-4 py-2 rounded-lg font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs"
          >
            Close
          </button>
          
          <a 
            href={tender.tenderLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors flex items-center gap-1.5 shadow-sm text-xs"
          >
            <span>Open on e-GP Portal</span>
            <ExternalLink size={14} />
          </a>
        </div>

      </div>
    </div>
  );
}
