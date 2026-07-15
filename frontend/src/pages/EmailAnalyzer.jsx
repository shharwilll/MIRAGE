// src/pages/EmailAnalyzer.jsx
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ResultCard from '../components/ResultCard';
import LoadingState from '../components/LoadingState';
import { api } from '../services/api';
import { SAMPLE_EMAILS } from '../data/sampleInputs';
import { ShieldCheck, MailWarning, Play, RefreshCw, AlertCircle, FileText } from 'lucide-react';

export default function EmailAnalyzer() {
  const [sender, setSender] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [linksInput, setLinksInput] = useState('');
  const [attachmentsInput, setAttachmentsInput] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const loadSample = (sample) => {
    setSender(sample.sender);
    setSubject(sample.subject);
    setBody(sample.body);
    setLinksInput(sample.links.join(', '));
    setAttachmentsInput(sample.attachments.join(', '));
    setResult(null);
    setError(null);
  };

  const handleClear = () => {
    setSender('');
    setSubject('');
    setBody('');
    setLinksInput('');
    setAttachmentsInput('');
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!sender || !subject || !body) {
      setError("Please input the Sender, Subject, and Message Body to trigger risk analysis.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    const parsedLinks = linksInput
      .split(',')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    const parsedAttachments = attachmentsInput
      .split(',')
      .map((a) => a.trim())
      .filter((a) => a.length > 0);

    try {
      const data = await api.analyzeEmail(sender, subject, body, parsedLinks, parsedAttachments);
      setResult(data);
    } catch (err) {
      setError(err.message || "FastAPI API endpoint is currently unreachable. Make sure the uvicorn server is running locally.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <PageHeader 
        category="ANALYZER"
        title="Email Risk Analyzer" 
        subtitle="Submit headers and body contents to compile risk scores and identify social engineering red flags."
      />

      {/* Quick load templates */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-surface border border-outline-variant p-4 rounded-lg shadow-sm">
        <span className="text-[10px] font-bold text-secondary uppercase tracking-widest flex items-center gap-1">
          <FileText size={13} className="text-primary" /> Templates:
        </span>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_EMAILS.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => loadSample(sample)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold border transition-all ${
                sample.label.startsWith("Phishing")
                  ? "bg-red-500/5 text-error border-red-500/20 hover:border-red-500/40 hover:bg-red-500/10"
                  : "bg-emerald-500/5 text-emerald-600 border-emerald-500/20 hover:border-emerald-500/40 hover:bg-emerald-500/10"
              }`}
            >
              {sample.label.startsWith("Phishing") ? <MailWarning size={12} /> : <ShieldCheck size={12} />}
              <span>{sample.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Input Form */}
        <form onSubmit={handleAnalyze} className="lg:col-span-6 bg-surface border border-outline-variant rounded-lg p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-outline-variant pb-3">
            <h2 className="text-xs font-bold text-on-surface uppercase tracking-widest">Inspection Inputs</h2>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          </div>
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">Sender Address</label>
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="rewards@univ-support.net"
              className="w-full bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded px-3.5 py-2.5 text-xs text-on-surface placeholder-outline focus:outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">Subject Line</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Urgent Scholarship Confirmation Required..."
              className="w-full bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded px-3.5 py-2.5 text-xs text-on-surface placeholder-outline focus:outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">Message Body</label>
            <textarea
              rows={6}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Dear Candidate, banking synchronization error..."
              className="w-full bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded px-3.5 py-2.5 text-xs text-on-surface placeholder-outline focus:outline-none transition-all resize-none font-sans leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">Links (Comma-separated)</label>
              <input
                type="text"
                value={linksInput}
                onChange={(e) => setLinksInput(e.target.value)}
                placeholder="http://scholarship-verify.example/confirm-account"
                className="w-full bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded px-3.5 py-2.5 text-xs text-on-surface placeholder-outline focus:outline-none transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">Attachments (Comma-separated)</label>
              <input
                type="text"
                value={attachmentsInput}
                onChange={(e) => setAttachmentsInput(e.target.value)}
                placeholder="form.pdf"
                className="w-full bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded px-3.5 py-2.5 text-xs text-on-surface placeholder-outline focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between gap-4 border-t border-outline-variant">
            <button
              type="button"
              onClick={handleClear}
              className="flex items-center gap-1.5 px-4 py-2.5 border border-outline-variant hover:bg-surface-container-low rounded text-xs font-semibold text-on-surface-variant transition-all"
            >
              <RefreshCw size={12} />
              Reset Form
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-on-primary hover:opacity-90 disabled:opacity-55 text-xs font-bold rounded transition-all"
            >
              <Play size={12} />
              Run Analysis
            </button>
          </div>
        </form>

        {/* Right Column: Results Output */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between border-b border-outline-variant pb-3">
            <h2 className="text-xs font-bold text-on-surface uppercase tracking-widest">Inspection Assessment</h2>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          </div>

          <div>
            {loading && (
              <LoadingState message="Analyzing context, parsing keywords weight, and checking domain mappings..." />
            )}

            {error && (
              <div className="bg-error-container/10 border border-error/20 text-error p-5 rounded flex gap-3.5 items-start">
                <AlertCircle className="text-error shrink-0 mt-0.5" size={16} />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1 text-error">Scan Interrupted</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed font-sans">{error}</p>
                </div>
              </div>
            )}

            {!loading && !error && !result && (
              <div className="border border-dashed border-outline-variant rounded-lg p-12 text-center text-on-surface-variant space-y-4 bg-surface-container-low/40">
                <MailWarning className="mx-auto text-outline" size={32} />
                <div className="space-y-1">
                  <h3 className="text-xs font-bold text-on-surface uppercase tracking-wider">Analysis Core Idle</h3>
                  <p className="text-[11px] text-on-surface-variant max-w-xs mx-auto font-sans leading-relaxed">
                    Load a sample email template above or fill in the workbench details to run heuristic threat diagnostics.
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
