import { useState, useMemo, useEffect } from 'react';
import { 
  Building2, Search, Moon, Sun, 
  RotateCcw, ChevronLeft, ChevronRight, FileText
} from 'lucide-react';
import type { Tender, FilterState } from './types';
import { tendersDataset } from './tenderData';
import TenderCard from './components/TenderCard';
import TenderModal from './components/TenderModal';

export default function App() {
  const [tenders] = useState<Tender[]>(tendersDataset);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('dorpotro_dark') === 'true' || 
        window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('dorpotro_dark', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('dorpotro_dark', 'false');
    }
  }, [isDarkMode]);

  // Filters State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    nature: 'All',
    method: 'All',
    district: 'All',
    organization: 'All',
    procuringEntity: 'All',
    tab: 'all'
  });

  // Modal State
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 12;

  // Extract unique dropdown options
  const options = useMemo(() => {
    const districts = new Set<string>();
    const orgs = new Set<string>();
    const pes = new Set<string>();

    tenders.forEach(t => {
      if (t.procuringDistrict) districts.add(t.procuringDistrict);
      if (t.organization) orgs.add(t.organization);
      if (t.procuringEntity) pes.add(t.procuringEntity);
    });

    return {
      districts: Array.from(districts).sort(),
      orgs: Array.from(orgs).sort(),
      pes: Array.from(pes).sort()
    };
  }, [tenders]);

  // Filter logic
  const filteredTenders = useMemo(() => {
    return tenders.filter(t => {
      // Tab filter
      if (filters.tab === 'active') {
        const datePart = (t.documentLastSellingDate || '').split(' ')[0];
        if (datePart) {
          const [y, m, d] = datePart.split('-').map(Number);
          const deadline = new Date(y, m - 1, d);
          if (deadline.getTime() < new Date().getTime()) return false;
        }
      } else if (filters.tab === 'archived') {
        const datePart = (t.documentLastSellingDate || '').split(' ')[0];
        if (datePart) {
          const [y, m, d] = datePart.split('-').map(Number);
          const deadline = new Date(y, m - 1, d);
          if (deadline.getTime() >= new Date().getTime()) return false;
        }
      }

      // Search Query
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const matches = 
          t.id.toLowerCase().includes(q) ||
          t.packageDescription.toLowerCase().includes(q) ||
          t.briefDescription.toLowerCase().includes(q) ||
          t.organization.toLowerCase().includes(q) ||
          t.procuringEntity.toLowerCase().includes(q) ||
          t.ministry.toLowerCase().includes(q) ||
          t.procuringDistrict.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // Nature
      if (filters.nature !== 'All') {
        if (!t.procurementNature.toUpperCase().includes(filters.nature.toUpperCase())) {
          return false;
        }
      }

      // Method
      if (filters.method !== 'All') {
        if (!t.procurementMethod.toUpperCase().includes(filters.method.toUpperCase())) {
          return false;
        }
      }

      // District
      if (filters.district !== 'All' && t.procuringDistrict !== filters.district) {
        return false;
      }

      // Organization
      if (filters.organization !== 'All' && t.organization !== filters.organization) {
        return false;
      }

      // PE
      if (filters.procuringEntity !== 'All' && t.procuringEntity !== filters.procuringEntity) {
        return false;
      }

      return true;
    });
  }, [tenders, filters]);

  // Tab counts
  const counts = useMemo(() => {
    const now = new Date().getTime();
    let active = 0;
    let archived = 0;

    tenders.forEach(t => {
      const datePart = (t.documentLastSellingDate || '').split(' ')[0];
      if (datePart) {
        const [y, m, d] = datePart.split('-').map(Number);
        const deadline = new Date(y, m - 1, d).getTime();
        if (deadline >= now) active++;
        else archived++;
      } else {
        active++;
      }
    });

    return { active, archived, total: tenders.length };
  }, [tenders]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredTenders.length / itemsPerPage) || 1;
  const paginatedTenders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTenders.slice(start, start + itemsPerPage);
  }, [filteredTenders, currentPage]);

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      nature: 'All',
      method: 'All',
      district: 'All',
      organization: 'All',
      procuringEntity: 'All',
      tab: 'all'
    });
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0b1c30] text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors">
      
      {/* Header Bar */}
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#0b1c30]/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo & Live Count */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white shadow-md">
              <Building2 size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                  DORPOTRO<span className="text-emerald-500">.BD</span>
                </h1>
                <span className="text-[10px] font-extrabold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  INTEL
                </span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Bangladesh e-GP Live Tender Portal
              </div>
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Live Tenders: {tenders.length}</span>
            </div>

            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

        </div>
      </header>

      {/* Main Explorer */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        
        {/* Search & Filter Controls Box */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
          
          {/* Top Search Input */}
          <div className="relative flex items-center">
            <Search size={18} className="absolute left-4 text-emerald-500 pointer-events-none" />
            <input 
              type="text" 
              placeholder="Search by ID, keyword, ref or ministry..."
              value={filters.searchQuery}
              onChange={(e) => { setFilters(prev => ({ ...prev, searchQuery: e.target.value })); setCurrentPage(1); }}
              className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl pl-11 pr-24 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors shadow-inner"
            />
            {filters.searchQuery && (
              <button 
                onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                className="absolute right-3 text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filters Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs">
            
            {/* Nature */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nature</label>
              <select 
                value={filters.nature}
                onChange={(e) => { setFilters(prev => ({ ...prev, nature: e.target.value })); setCurrentPage(1); }}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-lg p-2 text-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500"
              >
                <option value="All">All Natures</option>
                <option value="Works">Works</option>
                <option value="Goods">Goods</option>
                <option value="Services">Services</option>
              </select>
            </div>

            {/* Method */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Method</label>
              <select 
                value={filters.method}
                onChange={(e) => { setFilters(prev => ({ ...prev, method: e.target.value })); setCurrentPage(1); }}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-lg p-2 text-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500"
              >
                <option value="All">All Methods</option>
                <option value="OTM">Open Tendering (OTM)</option>
                <option value="LTM">Limited Tendering (LTM)</option>
                <option value="RFQ">Quotation (RFQ)</option>
                <option value="DPM">Direct (DPM)</option>
              </select>
            </div>

            {/* District */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">District</label>
              <select 
                value={filters.district}
                onChange={(e) => { setFilters(prev => ({ ...prev, district: e.target.value })); setCurrentPage(1); }}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-lg p-2 text-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500"
              >
                <option value="All">All Districts</option>
                {options.districts.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Organization */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Organization</label>
              <select 
                value={filters.organization}
                onChange={(e) => { setFilters(prev => ({ ...prev, organization: e.target.value })); setCurrentPage(1); }}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-lg p-2 text-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500 truncate"
              >
                <option value="All">All Organizations</option>
                {options.orgs.map(o => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            {/* Procuring Entity */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">PE Entity</label>
              <select 
                value={filters.procuringEntity}
                onChange={(e) => { setFilters(prev => ({ ...prev, procuringEntity: e.target.value })); setCurrentPage(1); }}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-lg p-2 text-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500 truncate"
              >
                <option value="All">All Procuring Entities</option>
                {options.pes.map(pe => (
                  <option key={pe} value={pe}>{pe}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Reset Filters Bar */}
          <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => { setFilters(prev => ({ ...prev, tab: 'active' })); setCurrentPage(1); }}
                className={`px-3 py-1 rounded-lg font-bold transition-colors ${filters.tab === 'active' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
              >
                Active ({counts.active})
              </button>
              <button 
                onClick={() => { setFilters(prev => ({ ...prev, tab: 'archived' })); setCurrentPage(1); }}
                className={`px-3 py-1 rounded-lg font-bold transition-colors ${filters.tab === 'archived' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
              >
                Archived ({counts.archived})
              </button>
              <button 
                onClick={() => { setFilters(prev => ({ ...prev, tab: 'all' })); setCurrentPage(1); }}
                className={`px-3 py-1 rounded-lg font-bold transition-colors ${filters.tab === 'all' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
              >
                ALL ({counts.total})
              </button>
            </div>

            <button 
              onClick={handleResetFilters}
              className="text-xs font-semibold text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 transition-colors"
            >
              <RotateCcw size={13} />
              Reset Filters
            </button>
          </div>

        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
          <div>
            Showing <strong className="text-slate-900 dark:text-white">{filteredTenders.length}</strong> matching tenders
          </div>
          <div>
            Page {currentPage} of {totalPages}
          </div>
        </div>

        {/* Tender Cards Grid */}
        {paginatedTenders.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center text-slate-500 dark:text-slate-400 space-y-3">
            <FileText size={40} className="mx-auto text-slate-400" />
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">No tenders match your filter criteria</h3>
            <p className="text-xs max-w-md mx-auto">Try resetting filters or searching for different keywords.</p>
            <button 
              onClick={handleResetFilters}
              className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-sm hover:bg-emerald-500 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedTenders.map(t => (
              <TenderCard 
                key={t.id}
                tender={t}
                onSelectTender={(selected) => setSelectedTender(selected)}
              />
            ))}
          </div>
        )}

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-4">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="text-xs font-semibold px-4 text-slate-600 dark:text-slate-300">
              Page {currentPage} of {totalPages}
            </span>

            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-4 px-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="font-bold text-slate-700 dark:text-slate-300">
            DORPOTRO.BD &bull; Simple Tender Intelligence
          </div>
          <div className="text-[11px] text-slate-400">
            1,752 Tenders Synchronized &bull; Direct e-GP Specs
          </div>
        </div>
      </footer>

      {/* Tender Modal */}
      {selectedTender && (
        <TenderModal 
          tender={selectedTender}
          onClose={() => setSelectedTender(null)}
        />
      )}

    </div>
  );
}
