import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  History as HistoryIcon, 
  Trash2, 
  Search, 
  ExternalLink, 
  ShieldAlert, 
  Calendar, 
  User, 
  Tag, 
  Sparkles,
  ChevronRight,
  Filter
} from 'lucide-react';
import Button from '../components/Button';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import { getHistory, clearHistory, deleteAnalysis, seedHistory } from '../services/api';

export const History = () => {
  const navigate = useNavigate();
  const [historyItems, setHistoryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRisk, setFilterRisk] = useState('ALL'); // ALL | HIGH | MEDIUM | LOW
  
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const data = await getHistory();
    setHistoryItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleClearAll = async () => {
    setIsClearing(true);
    await clearHistory();
    setHistoryItems([]);
    setIsClearing(false);
    setIsClearModalOpen(false);
  };

  const handleDeleteItem = async (e, id) => {
    e.stopPropagation();
    const updated = await deleteAnalysis(id);
    setHistoryItems(updated);
  };

  const handleSeedSamples = async () => {
    setLoading(true);
    const samples = await seedHistory();
    setHistoryItems(samples);
    setLoading(false);
  };

  // Filtered items based on search query & risk filter
  const filteredItems = historyItems.filter((item) => {
    const matchesSearch = 
      (item.email?.sender || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.email?.subject || '').toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filterRisk === 'HIGH') return item.riskScore >= 61;
    if (filterRisk === 'MEDIUM') return item.riskScore >= 31 && item.riskScore <= 60;
    if (filterRisk === 'LOW') return item.riskScore <= 30;

    return true;
  });

  return (
    <div className="max-w-5xl mx-auto py-6 sm:py-10 px-4 space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400 mb-2">
            <HistoryIcon className="w-3.5 h-3.5" />
            <span>Local Storage Cache</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            Analysis History
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Review past email evaluations stored in your browser session.
          </p>
        </div>

        {historyItems.length > 0 && (
          <div className="flex items-center gap-2.5">
            <Button
              size="sm"
              variant="outline"
              icon={Trash2}
              onClick={() => setIsClearModalOpen(true)}
            >
              Clear History
            </Button>
            <Link to="/analyze">
              <Button size="sm" variant="primary" icon={Search}>
                New Analysis
              </Button>
            </Link>
          </div>
        )}
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-400 font-mono">Loading history records...</p>
        </div>
      ) : historyItems.length === 0 ? (
        <EmptyState
          icon={HistoryIcon}
          title="No Analysis History Yet"
          description="Emails you analyze will be stored locally on this device for quick reference."
          actionText="Analyze an Email"
          actionIcon={Search}
          onAction={() => navigate('/analyze')}
          secondaryActionText="Load Sample Demo History"
          onSecondaryAction={handleSeedSamples}
        />
      ) : (
        <div className="space-y-4">
          
          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900 border border-slate-800 rounded-xl p-3">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sender or subject..."
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg pl-9 pr-3 py-1.5 text-xs sm:text-sm text-slate-200 placeholder:text-slate-500"
              />
            </div>

            {/* Risk Category Filters */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
              {[
                { id: 'ALL', label: 'All Items' },
                { id: 'HIGH', label: 'High Risk' },
                { id: 'MEDIUM', label: 'Suspicious' },
                { id: 'LOW', label: 'Safe' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setFilterRisk(filter.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    filterRisk === filter.id
                      ? 'bg-slate-800 text-cyan-300 border border-slate-700 font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

          </div>

          {/* History Records List */}
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center bg-slate-900/50 border border-slate-800 rounded-xl">
              <p className="text-sm text-slate-400">No history items match your search filter.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredItems.map((item) => {
                const isHigh = item.riskScore >= 61;
                const isMed = item.riskScore >= 31 && item.riskScore <= 60;
                
                const badgeStyle = isHigh
                  ? 'bg-rose-950/60 border-rose-800/80 text-rose-300'
                  : isMed
                  ? 'bg-amber-950/60 border-amber-800/80 text-amber-300'
                  : 'bg-emerald-950/60 border-emerald-800/80 text-emerald-300';

                return (
                  <div
                    key={item.id}
                    onClick={() => navigate(`/result/${item.id}`, { state: { analysis: item } })}
                    className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-all duration-150 group"
                  >
                    
                    {/* Main Info */}
                    <div className="space-y-1.5 flex-1 min-w-0">
                      
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono border font-semibold ${badgeStyle}`}>
                          {item.classification} ({item.riskScore}/100)
                        </span>
                        <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.formattedDate || 'Recent'}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors truncate">
                        {item.email?.subject || '(No subject)'}
                      </h3>

                      <div className="flex items-center gap-1 text-xs text-slate-400 font-mono truncate">
                        <span className="text-slate-500">From:</span>
                        <span className="truncate">{item.email?.sender}</span>
                      </div>

                    </div>

                    {/* Right side actions */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                      <button
                        type="button"
                        onClick={(e) => handleDeleteItem(e, item.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                        title="Delete from history"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex items-center gap-1 text-xs font-semibold text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                        <span>View Result</span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>
      )}

      {/* Confirmation Modal for Clearing History */}
      <Modal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        title="Clear Analysis History"
        description="Are you sure you want to remove all saved email analyses? This action cannot be undone."
        confirmText="Yes, Clear All"
        confirmVariant="danger"
        onConfirm={handleClearAll}
        loading={isClearing}
      />

    </div>
  );
};

export default History;

