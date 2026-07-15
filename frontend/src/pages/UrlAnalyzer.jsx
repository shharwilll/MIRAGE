// src/pages/UrlAnalyzer.jsx
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ResultCard from '../components/ResultCard';
import LoadingState from '../components/LoadingState';
import { api } from '../services/api';
import { SAMPLE_URLS } from '../data/sampleInputs';
import { ShieldCheck, Link2, Play, RefreshCw, AlertCircle, Cpu } from 'lucide-react';

export default function UrlAnalyzer() {
  const [urlInput, setUrlInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const loadSample = (sample) => {
    setUrlInput(sample.url);
    setResult(null);
    setError(null);
  };

  const handleClear = () => {
    setUrlInput('');
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!urlInput) {
      setError("Please enter a web link to scan.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await api.analyzeUrl(urlInput);
      setResult(data);
    } catch (err) {
      setError(err.message || "Failed to make contact with URL analyzer backend. Make sure FastAPI server is running.");
    } finally {
      setLoading(false);
    }
  };

  const renderVisualDecomposition = (urlStr) => {
    if (!result || !urlStr) return null;
    
    let domainPart = "";
    let pathPart = "";
    let protocolPart = "";

    try {
      const urlObj = new URL(urlStr.startsWith("http") ? urlStr : `http://${urlStr}`);
      protocolPart = urlObj.protocol + "//";
      domainPart = urlObj.hostname;
      pathPart = urlObj.pathname + urlObj.search + urlObj.hash;
    } catch (e) {
      domainPart = urlStr;
    }

    return (
      <div 
        className="bg-surface border border-outline-variant p-6 rounded-lg space-y-4 shadow-sm"
      >
        <div className="flex items-center justify-between border-b border-outline-variant pb-2">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-1.5">
            <Cpu size={13} className="text-primary" /> URL Segment Inspector
          </h3>
          <span className="text-[9px] text-primary font-bold uppercase tracking-wider">Diagnostics</span>
        </div>
        
        <div className="bg-surface-container-low p-4 rounded border border-outline-variant overflow-x-auto font-mono text-xs flex flex-wrap items-center gap-x-1.5 gap-y-1 select-none">
          {protocolPart && (
            <span className="text-primary font-bold">{protocolPart}</span>
          )}
          <span className="text-on-surface font-bold border-b border-dashed border-primary pb-0.5 px-1 bg-primary/5 rounded-sm">
            {domainPart}
          </span>
          {pathPart && pathPart !== "/" && (
            <span className="text-on-surface-variant">{pathPart}</span>
          )}
        </div>

        <p className="text-[11px] text-on-surface-variant leading-relaxed">
          <strong>Explainability Tip</strong>: Modern web browsers resolve domain addresses based on the 
          <span className="text-primary font-bold"> right-most segment </span>. Attackers insert well-known names into subdomains (e.g. 
          <span className="text-error font-semibold font-mono bg-error-container/20 px-1 rounded-sm"> paypal.com-verify.example.xyz </span>) to trick users into trusting a link, 
          when in fact the destination is <span className="text-primary font-semibold font-mono">example.xyz</span>.
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-6 font-sans">
      <PageHeader 
        category="ANALYZER"
        title="URL Trust Analyzer" 
        subtitle="Validate domains format, inspect homograph character spoofs, and highlight suspicious redirect keywords."
      />

      {/* Quick templates */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-surface border border-outline-variant p-4 rounded-lg shadow-sm">
        <span className="text-[10px] font-bold text-secondary uppercase tracking-widest flex items-center gap-1">
          <Link2 size={13} className="rotate-45 text-primary" /> Templates:
        </span>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_URLS.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => loadSample(sample)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold border transition-all ${
                sample.label.startsWith("Risky")
                  ? "bg-red-500/5 text-error border-red-500/20 hover:border-red-500/40 hover:bg-red-500/10"
                  : "bg-emerald-500/5 text-emerald-600 border-emerald-500/20 hover:border-emerald-500/40 hover:bg-emerald-500/10"
              }`}
            >
              {sample.label.startsWith("Risky") ? <Link2 size={12} className="rotate-45" /> : <ShieldCheck size={12} />}
              <span>{sample.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Form Workbench */}
        <div className="lg:col-span-6 space-y-6">
          <form onSubmit={handleAnalyze} className="bg-surface border border-outline-variant rounded-lg p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 className="text-xs font-bold text-on-surface uppercase tracking-widest">Inspection Inputs</h2>
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">Inspect Web URL Link</label>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="e.g. http://paypal-verify-secure.example.xyz/signin"
                className="w-full bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded px-3.5 py-2.5 text-xs text-on-surface placeholder-outline focus:outline-none transition-all"
              />
            </div>

            <div className="pt-3 flex items-center justify-between gap-4 border-t border-outline-variant">
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center gap-1.5 px-4 py-2.5 border border-outline-variant hover:bg-surface-container-low rounded text-xs font-semibold text-on-surface transition-all"
              >
                <RefreshCw size={12} />
                Clear Workbench
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-primary hover:bg-primary-container text-white disabled:bg-primary/50 text-xs font-bold rounded transition-all"
              >
                <Play size={12} />
                Run Diagnostics
              </button>
            </div>
          </form>

          {/* Segment parser rendering */}
          {result && renderVisualDecomposition(urlInput)}
        </div>

        {/* Right Column: Assessment Details */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between border-b border-outline-variant pb-3">
            <h2 className="text-xs font-bold text-on-surface uppercase tracking-widest">Inspection Assessment</h2>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          </div>

          <div>
            {loading && (
              <LoadingState message="Decoding punycode mappings, verifying TLD safety records, and scanning subdomain structures..." />
            )}

            {error && (
              <div
                className="bg-error-container/10 border border-error/20 text-on-error-container p-5 rounded-lg flex gap-3.5 items-start"
              >
                <div className="p-1.5 bg-surface border border-outline-variant rounded shrink-0">
                  <AlertCircle className="text-error" size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1 text-error">Scan Interrupted</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{error}</p>
                </div>
              </div>
            )}

            {!loading && !error && !result && (
              <div
                className="border border-dashed border-outline-variant rounded-lg p-12 text-center text-on-surface-variant space-y-3 bg-surface shadow-sm"
              >
                <Link2 className="mx-auto text-outline rotate-45 animate-pulse" size={32} />
                <div className="space-y-1">
                  <h3 className="text-xs font-bold text-on-surface uppercase tracking-wider">Analysis Core Idle</h3>
                  <p className="text-[11px] text-on-surface-variant max-w-xs mx-auto leading-relaxed">
                    Paste a link on the left or select a template to inspect safety indicators.
                  </p>
                </div>
              </div>
            )}

            {!loading && !error && result && (
              <ResultCard result={result} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
