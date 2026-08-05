import React from 'react';
import { MapPin, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import type { Tender } from '../types';

interface TenderCardProps {
  tender: Tender;
  onSelectTender: (tender: Tender) => void;
}

export default function TenderCard({ tender, onSelectTender }: TenderCardProps) {
  const [showEligibility, setShowEligibility] = React.useState(false);

  // Format method badge
  const getMethodShort = (method: string) => {
    if (method.includes('LTM') || method.includes('Limited')) return 'LTM';
    if (method.includes('RFQ') || method.includes('Quotation')) return 'RFQ';
    if (method.includes('DPM') || method.includes('Direct')) return 'DPM';
    return 'OTM';
  };

  // Format nature badge
  const getNatureBadge = (nature: string) => {
    const n = (nature || 'WORKS').toUpperCase();
    if (n.includes('GOODS')) return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">GOODS</span>;
    if (n.includes('SERVICE')) return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">SERVICES</span>;
    return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">WORKS</span>;
  };

  // Calculate days left before deadline
  const getDaysLeft = (deadlineStr: string) => {
    try {
      const datePart = deadlineStr.split(' ')[0];
      const [year, month, day] = datePart.split('-').map(Number);
      const deadline = new Date(year, month - 1, day);
      const now = new Date();
      const diffMs = deadline.getTime() - now.getTime();
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      
      if (diffDays < 0) return <span className="text-amber-500 font-semibold">Expired</span>;
      if (diffDays === 0) return <span className="text-red-500 font-semibold">Today</span>;
      return <span className="text-slate-600 dark:text-slate-300 font-medium">{diffDays} Days</span>;
    } catch (e) {
      return <span className="text-slate-400">N/A</span>;
    }
  };

  // Format amount
  const formatBDT = (amount: number) => {
    if (!amount) return '৳ 0';
    if (amount >= 10000000) return `৳ ${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `৳ ${(amount / 100000).toFixed(2)} L`;
    return `৳ ${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
              ID: {tender.id}
            </span>
            <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded">
              {getMethodShort(tender.procurementMethod)}
            </span>
            <span className="text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded">
              {tender.budgetType}
            </span>
          </div>
          <div>{getNatureBadge(tender.procurementNature)}</div>
        </div>

        {/* Location & Agency */}
        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1 font-medium">
          <MapPin size={13} className="text-emerald-500 shrink-0" />
          <span className="truncate">{tender.procuringDistrict || 'Dhaka'} &bull; {tender.organization}</span>
        </div>

        <div className="text-[11px] text-slate-400 dark:text-slate-500 mb-2 truncate">
          PE: {tender.procuringEntity}
        </div>

        {/* Title */}
        <h3 
          className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-relaxed cursor-pointer"
          onClick={() => onSelectTender(tender)}
        >
          {tender.packageDescription || tender.briefDescription}
        </h3>

        {/* Eligibility Dropdown Toggle */}
        <div className="mb-3">
          <button 
            className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            onClick={() => setShowEligibility(!showEligibility)}
          >
            <span>Show Eligibility</span>
            {showEligibility ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>

          {showEligibility && (
            <div className="mt-1.5 p-2 bg-slate-50 dark:bg-slate-800/60 rounded text-[11px] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 leading-normal">
              {tender.eligibility}
            </div>
          )}
        </div>

        {/* Financial Metrics Row */}
        <div className="grid grid-cols-3 gap-1 bg-slate-50 dark:bg-slate-800/40 p-2 rounded-lg mb-3 border border-slate-100 dark:border-slate-800 text-center">
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Price</div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200">{formatBDT(tender.documentPrice)}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Security</div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200">{formatBDT(tender.securityAmount)}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Est. Budget</div>
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 truncate">{tender.estimatedCost || 'Rate Contract'}</div>
          </div>
        </div>

        {/* Dates Row */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-3 border-t border-slate-100 dark:border-slate-800/80 pt-2">
          <div>
            <div className="text-[9px] uppercase text-slate-400 font-bold">Published</div>
            <div className="font-semibold text-slate-700 dark:text-slate-300">{tender.publicationDate.split(' ')[0]}</div>
          </div>

          <div className="text-center">
            <div className="text-[9px] uppercase text-slate-400 font-bold">Time Left</div>
            <div className="font-semibold">{getDaysLeft(tender.documentLastSellingDate)}</div>
          </div>

          <div className="text-right">
            <div className="text-[9px] uppercase text-slate-400 font-bold">Selling Deadline</div>
            <div className="font-semibold text-slate-700 dark:text-slate-300">{tender.documentLastSellingDate}</div>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button 
        onClick={() => onSelectTender(tender)}
        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
      >
        <span>BID NOW</span>
        <ExternalLink size={13} />
      </button>
    </div>
  );
}
