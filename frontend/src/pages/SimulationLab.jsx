// src/pages/SimulationLab.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import SimulationCard from '../components/SimulationCard';
import LoadingState from '../components/LoadingState';
import { api } from '../services/api';
import { ShieldCheck, Mail, ShieldAlert, CheckCircle2, AlertCircle, ArrowRight, BookOpen, Terminal } from 'lucide-react';

export default function SimulationLab() {
  const [scenarios, setScenarios] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [attempts, setAttempts] = useState({}); // { [scenario_id]: { selectedAction, score, feedback, red_flags_missed, correct_action, learning_tip } }
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchScenarios();
  }, []);

  const fetchScenarios = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getSimulationScenarios();
      setScenarios(data);
    } catch (err) {
      setError("Failed to fetch educational scenarios. Ensure FastAPI server is online.");
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (uiAction) => {
    const activeScenario = scenarios[activeIdx];
    if (!activeScenario) return;

    // Map UI actions to backend expected values
    let apiAction = "Trust/Verify";
    if (uiAction === "Report as suspicious") {
      apiAction = "Report as Phishing";
    } else if (uiAction === "Ignore and verify independently") {
      apiAction = "Archive/Delete";
    }

    setSubmitting(true);
    try {
      const result = await api.submitSimulationResponse(activeScenario.scenario_id, apiAction);
      
      // Coherence replacement of feedback to match custom UI labels
      const updatedFeedback = result.feedback
        .replace(/Report as Phishing/g, "Report as suspicious")
        .replace(/Report as Phishing/gi, "Report as suspicious");

      setAttempts((prev) => ({
        ...prev,
        [activeScenario.scenario_id]: {
          selectedAction: uiAction,
          score: result.score,
          feedback: updatedFeedback,
          red_flags_missed: result.red_flags_missed,
          correct_action: "Report as suspicious",
          learning_tip: result.learning_tip
        }
      }));
    } catch (err) {
      alert("Failed to grade decision: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    if (activeIdx < scenarios.length - 1) {
      setActiveIdx((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setAttempts({});
    setActiveIdx(0);
  };

  if (loading) {
    return <LoadingState message="Fetching controlled simulation scenarios, initializing sandbox databases..." />;
  }

  if (error) {
    return (
      <div className="bg-error-container/10 border border-error/20 text-on-error-container p-6 rounded-lg flex gap-3.5 items-start max-w-lg mx-auto mt-12 shadow-sm">
        <AlertCircle className="text-error shrink-0 mt-0.5" size={20} />
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-1">Initialization Failed</h4>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-4">{error}</p>
          <button 
            onClick={fetchScenarios} 
            className="px-4 py-2 bg-primary hover:bg-primary-container text-white rounded text-xs font-bold transition-all"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const activeScenario = scenarios[activeIdx];
  const attempt = activeScenario ? attempts[activeScenario.scenario_id] : null;
  const isLastScenario = activeIdx === scenarios.length - 1;

  // Aggregate stats
  const totalAttempted = Object.keys(attempts).length;
  const totalScore = Object.values(attempts).reduce((acc, curr) => acc + curr.score, 0);
  const avgScore = totalAttempted > 0 ? (totalScore / totalAttempted).toFixed(0) : 0;
  
  // Progress bar calculation
  const completionPercentage = (totalAttempted / scenarios.length) * 100;

  return (
    <div className="space-y-6 font-sans">
      <PageHeader 
        category="EDUCATION"
        title="Simulation Lab" 
        subtitle="Practice threat diagnostics within a safe mock email client workspace."
      >
        {totalAttempted > 0 && (
          <div className="flex items-center gap-4 bg-surface border border-outline-variant px-4 py-2 rounded text-xs font-semibold shadow-sm">
            <span className="text-on-surface-variant uppercase tracking-widest text-[9px]">Performance:</span>
            <span className={avgScore >= 80 ? "text-emerald-600 font-bold" : avgScore >= 50 ? "text-amber-600 font-bold" : "text-error font-bold"}>
              {avgScore}% Score ({totalAttempted}/{scenarios.length} Scenarios)
            </span>
            <button 
              onClick={handleReset} 
              className="text-[9px] uppercase tracking-widest text-primary hover:text-primary-container border-l border-outline-variant pl-3.5 transition-colors font-bold"
            >
              Reset Session
            </button>
          </div>
        )}
      </PageHeader>

      {/* Progress indicators */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
          <span>Sandbox Completion Rate</span>
          <span className="text-primary">{totalAttempted} / {scenarios.length} Scenarios</span>
        </div>
        <div className="w-full h-2 bg-surface-container border border-outline-variant rounded-full overflow-hidden">
          <div 
            style={{ width: `${completionPercentage}%` }}
            className="h-full bg-primary transition-all duration-500 ease-out"
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Inbox List */}
        <div className="lg:col-span-3 bg-surface border border-outline-variant rounded-lg p-4 flex flex-col gap-3 min-h-[300px] shadow-sm">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant pb-2 flex items-center gap-1.5">
            <Mail size={13} className="text-primary" /> Active Alert Feed
          </span>
          <div className="space-y-2 overflow-y-auto max-h-[500px] flex-grow pr-1">
            {scenarios.map((sc, idx) => {
              const scAttempt = attempts[sc.scenario_id];
              return (
                <SimulationCard
                  key={sc.scenario_id}
                  sender={sc.mock_email_content.sender.split('@')[0]}
                  subject={sc.title}
                  snippet={sc.mock_email_content.body.substring(0, 32) + "..."}
                  isSelected={idx === activeIdx}
                  score={scAttempt ? scAttempt.score : null}
                  onClick={() => setActiveIdx(idx)}
                />
              );
            })}
          </div>
        </div>

        {/* Middle Column: Email Content View */}
        <div className="lg:col-span-6 bg-surface border border-outline-variant rounded-lg flex flex-col overflow-hidden min-h-[400px] shadow-sm">
          {activeScenario ? (
            <div className="flex-grow flex flex-col">
              {/* Email Headers */}
              <div className="p-4 bg-surface-container-low border-b border-outline-variant space-y-2">
                <div className="text-xs font-bold text-on-surface-variant">
                  Subject: <span className="font-extrabold text-on-surface pl-1">{activeScenario.mock_email_content.subject}</span>
                </div>
                <div className="text-[10px] text-on-surface-variant flex flex-wrap gap-x-4 gap-y-1 font-mono uppercase">
                  <div>From: <span className="font-bold text-on-surface">{activeScenario.mock_email_content.sender}</span></div>
                  {activeScenario.mock_email_content.reply_to && (
                    <div>Reply-To: <span className="font-bold text-on-surface">{activeScenario.mock_email_content.reply_to}</span></div>
                  )}
                </div>
              </div>

              {/* Email Body */}
              <div className="p-6 flex-grow font-sans text-xs md:text-sm text-on-surface whitespace-pre-line leading-relaxed overflow-y-auto max-h-[350px] bg-white">
                {activeScenario.mock_email_content.body}
              </div>

              {/* Attachments */}
              {activeScenario.mock_email_content.attachments.length > 0 && (
                <div className="p-3 bg-surface-container-low border-t border-outline-variant flex flex-wrap gap-2 items-center">
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest shrink-0">Attached:</span>
                  {activeScenario.mock_email_content.attachments.map((att, idx) => (
                    <span key={idx} className="bg-surface border border-outline-variant text-on-surface text-xs px-3 py-1 rounded flex items-center gap-1 shadow-sm select-none">
                      📎 {att}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="flex-grow flex items-center justify-center p-12 text-center text-on-surface-variant">
              No active scenario loaded
            </div>
          )}
        </div>

        {/* Right Column: Interactive Terminal Desk */}
        <div className="lg:col-span-3 flex flex-col">
          {activeScenario && (
            <div className="bg-surface border border-outline-variant rounded-lg p-5 shadow-sm flex-grow flex flex-col justify-between space-y-4">
              <div className="space-y-4 flex-grow flex flex-col justify-start">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant pb-2 flex items-center gap-1.5">
                  <Terminal size={13} className="text-primary" /> Action Terminal
                </span>

                <AnimatePresence mode="wait">
                  {!attempt ? (
                    <motion.div 
                      key="actions"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4 animate-fade-in"
                    >
                      <p className="text-xs text-on-surface-variant leading-relaxed font-sans">
                        Read the email payload in the center view. What response does security protocol require?
                      </p>
                      <div className="space-y-2">
                        {["Click the link", "Reply to sender", "Download attachment", "Report as suspicious", "Ignore and verify independently"].map((act) => (
                          <button
                            key={act}
                            disabled={submitting}
                            onClick={() => handleAction(act)}
                            className="w-full text-left px-4 py-3 bg-surface hover:bg-surface-container border border-outline-variant text-xs font-bold rounded text-on-surface transition-all shadow-sm hover:border-primary"
                          >
                            {act}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    // Graded Debrief Panel
                    <motion.div 
                      key="debrief"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-4 flex-grow flex flex-col justify-start"
                    >
                      <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Assessment Report</span>
                        <span className={`text-[10px] font-extrabold uppercase tracking-widest ${attempt.score === 100 ? "text-emerald-600" : "text-error"}`}>
                          {attempt.score === 100 ? "Passed" : "Failed"}
                        </span>
                      </div>

                      <div className={`p-3.5 rounded border text-xs leading-relaxed shadow-sm font-sans ${
                        attempt.score === 100 ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-700' : 'bg-red-500/5 border-red-500/20 text-error'
                      }`}>
                        {attempt.feedback}
                      </div>

                      {attempt.score === 0 && attempt.red_flags_missed.length > 0 && (
                        <div className="space-y-2 bg-surface-container-low p-3 rounded border border-error/15">
                          <span className="text-[9px] font-bold text-error uppercase tracking-widest block flex items-center gap-1">
                            <ShieldAlert size={12} /> Missed Warning Cues:
                          </span>
                          <ul className="space-y-1 text-[10px] text-on-surface-variant list-disc pl-4 leading-relaxed font-sans">
                            {attempt.red_flags_missed.map((flag, idx) => (
                              <li key={idx}>{flag}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="space-y-1 bg-surface-container-low p-3 rounded border border-emerald-500/15">
                        <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest block flex items-center gap-1">
                          <BookOpen size={12} /> Guided Takeaway:
                        </span>
                        <p className="text-[11px] text-on-surface-variant leading-relaxed font-sans">
                          {attempt.learning_tip}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation button at bottom */}
              {attempt && (
                <div className="pt-4 border-t border-outline-variant">
                  {!isLastScenario ? (
                    <button
                      onClick={handleNext}
                      className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-primary hover:bg-primary-container text-white text-xs font-bold rounded transition-all"
                    >
                      Next Scenario <ArrowRight size={14} />
                    </button>
                  ) : (
                    <div className="text-center py-2 text-xs font-bold text-emerald-700 flex items-center justify-center gap-1.5 border border-emerald-500/20 bg-emerald-500/5 rounded uppercase tracking-wider">
                      <CheckCircle2 size={14} /> Training Complete!
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
