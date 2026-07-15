// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import LoadingState from '../components/LoadingState';
import { api } from '../services/api';
import { Activity, Mail, Link, Percent, ShieldAlert, HeartPulse, RefreshCw, BarChart2, Database } from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [datasetData, setDatasetData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const summary = await api.getDashboardSummary();
      setData(summary);
      try {
        const datasetSummary = await api.getDatasetSummary();
        setDatasetData(datasetSummary);
      } catch (err) {
        console.error("Failed to load dataset summary", err);
      }
    } catch (err) {
      setError("Failed to fetch dashboard metrics. Verify FastAPI is online.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingState message="Aggregating simulation completion scores, loading dashboard stats..." />;
  }

  if (error) {
    return (
      <div className="bg-error-container/10 border border-error/20 text-on-error-container p-6 rounded-lg flex gap-3.5 items-start max-w-lg mx-auto mt-12 shadow-sm font-sans">
        <ShieldAlert className="text-error shrink-0 mt-0.5" size={20} />
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-1">Metrics Loading Failed</h4>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-4">{error}</p>
          <button 
            onClick={fetchDashboardData} 
            className="px-4 py-2 bg-primary hover:bg-primary-container text-white rounded text-xs font-bold transition-all"
          >
            Retry Fetch
          </button>
        </div>
      </div>
    );
  }

  // Find max flag count to scale SVG bar chart widths
  const maxFlagCount = Math.max(...data.most_common_red_flags.map((item) => item.count), 1);

  return (
    <div className="space-y-6 font-sans">
      <PageHeader 
        category="METRICS"
        title="Metrics Dashboard" 
        subtitle="Aggregated safety indicators, mock completion rates, and threat registries log."
      >
        <button
          onClick={fetchDashboardData}
          className="flex items-center gap-1.5 px-3.5 py-2 border border-outline-variant rounded text-xs font-semibold text-on-surface hover:bg-surface-container transition-all select-none"
        >
          <RefreshCw size={12} className="text-primary" /> Sync Metrics
        </button>
      </PageHeader>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard 
          title="Total Simulation Runs" 
          value={data.total_simulations} 
          subtitle="Attempts logged globally" 
          icon={Activity} 
        />
        <StatCard 
          title="Avg Awareness Score" 
          value={`${data.average_awareness_score}%`} 
          subtitle="Correct threat identification" 
          icon={Percent} 
        />
        <StatCard 
          title="Phishing Emails Flagged" 
          value={data.high_risk_emails_detected} 
          subtitle="Heuristics cataloged" 
          icon={Mail} 
        />
        <StatCard 
          title="Risky Links Intercepted" 
          value={data.risky_urls_detected} 
          subtitle="Domain validation matches" 
          icon={Link} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Panel: Common Red Flags Frequency Chart */}
        <div className="lg:col-span-8 bg-surface border border-outline-variant rounded-lg p-6 space-y-6 shadow-sm relative overflow-hidden">
          <div>
            <h2 className="text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-1.5">
              <BarChart2 size={16} className="text-primary" /> Heuristic Threat Marker Frequencies
            </h2>
            <p className="text-xs text-on-surface-variant">Breakdown of warning indicators triggered during email and URL scans.</p>
          </div>
          
          <div className="space-y-5">
            {data.most_common_red_flags.map((item, idx) => {
              const percentage = (item.count / maxFlagCount) * 100;
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-on-surface-variant text-[11px]">{item.flag}</span>
                    <span className="text-primary font-mono text-[11px]">{item.count} counts</span>
                  </div>
                  {/* Styled CSS Bar Chart */}
                  <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden border border-outline-variant relative">
                    <div 
                      style={{ width: `${percentage}%` }}
                      className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Module Status List */}
        <div className="lg:col-span-4 bg-surface border border-outline-variant rounded-lg p-6 space-y-5 shadow-sm relative overflow-hidden">
          <div>
            <h2 className="text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-1.5">
              <HeartPulse size={16} className="text-primary" /> Module Health Registry
            </h2>
            <p className="text-xs text-on-surface-variant">Live operational states of server-side diagnostics.</p>
          </div>

          <div className="space-y-3 relative">
            {Object.entries(data.module_status).map(([moduleName, statusStr]) => {
              const cleanName = moduleName.replace(/_/g, ' ');
              const isActive = statusStr.toLowerCase() === "operational" || statusStr.toLowerCase() === "active";
              return (
                <div key={moduleName} className="flex items-center justify-between p-3 bg-surface-container-low rounded border border-outline-variant text-xs font-semibold hover:border-primary transition-colors">
                  <span className="text-on-surface-variant capitalize font-medium text-[11px]">{cleanName}</span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] uppercase font-bold tracking-wider ${
                    isActive 
                      ? 'bg-emerald-500/5 text-emerald-600 border border-emerald-500/20'
                      : 'bg-red-500/5 text-error border border-red-500/20'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></span>
                    {statusStr}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {datasetData && (
        <div className="bg-surface border border-outline-variant rounded-lg p-6 space-y-4 shadow-sm relative overflow-hidden">
          <div>
            <h2 className="text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-1.5">
              <Database size={16} className="text-primary" /> Sanitized Training Dataset Registry
            </h2>
            <p className="text-xs text-on-surface-variant text-[11px]">Structured metrics of the project-specific educational dataset layer.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-surface-container-low border border-outline-variant rounded hover:border-primary transition-colors">
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Email Samples</div>
              <div className="text-xl font-bold text-primary mt-1">{datasetData.total_email_samples}</div>
              <div className="text-[10px] text-on-surface-variant mt-1">
                {datasetData.phishing_like_email_samples} Phishing-like | {datasetData.safe_email_samples} Safe
              </div>
            </div>
            <div className="p-4 bg-surface-container-low border border-outline-variant rounded hover:border-primary transition-colors">
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">URL Samples</div>
              <div className="text-xl font-bold text-primary mt-1">{datasetData.total_url_samples}</div>
              <div className="text-[10px] text-on-surface-variant mt-1">
                {datasetData.risky_like_url_samples} Risky-like | {datasetData.safe_url_samples} Safe
              </div>
            </div>
            <div className="p-4 bg-surface-container-low border border-outline-variant rounded hover:border-primary transition-colors">
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Simulation Scenarios</div>
              <div className="text-xl font-bold text-primary mt-1">{datasetData.total_simulation_scenarios}</div>
              <div className="text-[10px] text-on-surface-variant mt-1">
                Controlled training scenarios
              </div>
            </div>
          </div>
          <div className="bg-primary/5 border border-primary/20 p-3.5 rounded text-[11px] text-on-surface-variant leading-relaxed">
            <span className="font-bold text-primary uppercase tracking-wider mr-1.5 text-[9px] border border-primary/30 px-1 py-0.5 rounded">Security Note</span>
            {datasetData.dataset_ethics_note}
          </div>
        </div>
      )}
    </div>
  );
}
