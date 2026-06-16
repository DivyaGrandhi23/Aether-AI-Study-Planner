import React, { useState } from "react";
import { CodingProblem } from "../types";
import { Sparkles, CheckCircle2, Circle, FileText, Send, BookOpen, AlertCircle, Award } from "lucide-react";

interface PlacementPrepProps {
  problems: CodingProblem[];
  onToggleProblemComplete: (id: string) => void;
  onAddProblemNotes: (id: string, notes: string) => void;
}

export default function PlacementPrep({
  problems,
  onToggleProblemComplete,
  onAddProblemNotes,
}: PlacementPrepProps) {
  const [activeTab, setActiveTab] = useState<"dsa" | "ats">("dsa");
  
  // ATS scanner state
  const [resumeText, setResumeText] = useState("");
  const [targetRole, setTargetRole] = useState("SDE-1 (Software Development Engineer)");
  const [atsResult, setAtsResult] = useState("");
  const [loadingAts, setLoadingAts] = useState(false);

  // Notes editing states
  const [selectedProbId, setSelectedProbId] = useState<string | null>(null);
  const [notesText, setNotesText] = useState("");

  const triggerAtsCheck = async () => {
    if (!resumeText.trim()) return;
    setLoadingAts(true);
    setAtsResult("");
    try {
      const response = await fetch("/api/gemini/resume-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText,
          targetRole,
        }),
      });
      const data = await response.json();
      setAtsResult(data.result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAts(false);
    }
  };

  const openNotesModal = (prob: CodingProblem) => {
    setSelectedProbId(prob.id);
    setNotesText(prob.notes || "");
  };

  const saveProblemNotes = () => {
    if (selectedProbId) {
      onAddProblemNotes(selectedProbId, notesText);
      setSelectedProbId(null);
    }
  };

  // Calculations
  const completedCount = problems.filter((p) => p.completed).length;

  return (
    <div className="space-y-6">
      {/* Sub tabs header */}
      <div className="flex border-b border-white/5 gap-4">
        {[
          { id: "dsa", label: "💻 LeetCode & DSA Roadmap" },
          { id: "ats", label: "📁 ATS Diagnostic Center" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 text-xs font-mono font-medium relative transition-colors cursor-pointer ${
              activeTab === tab.id ? "text-indigo-400" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            <span>{tab.label}</span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-indigo-500" />
            )}
          </button>
        ))}
      </div>

      {activeTab === "dsa" ? (
        <div className="space-y-6">
          {/* DSA checklist dashboard card */}
          <div className="bg-[#0b0b10] border border-white/5 rounded-3xl p-5 md:p-6 glass-panel flex flex-col sm:flex-row justify-between items-center gap-4 relative overflow-hidden">
            <div className="space-y-1">
              <h2 className="text-sm font-semibold font-display text-white">Data Structures & Agorithms Progress Tracker</h2>
              <p className="text-xs text-gray-400">Master high-frequency FAANG interview questions. Complete items to secure rank XP rewards.</p>
            </div>
            
            <div className="text-center bg-[#121220] px-5 py-3.5 rounded-2xl border border-indigo-500/10 shrink-0 font-mono text-xs">
              <span className="text-gray-500 text-[10px] block uppercase">PROBLEMS MASTERED</span>
              <span className="text-lg font-bold text-indigo-400 font-display">{completedCount} / {problems.length}</span>
              <span className="text-[10px] text-gray-400 block mt-1">+{completedCount * 100} XP Accumulated</span>
            </div>
          </div>

          {/* SDE Grid checklists */}
          <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 glass-panel">
            <div className="overflow-x-auto text-xs text-gray-300">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 font-mono text-[10px] text-gray-500 uppercase">
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5">Challenge Title</th>
                    <th className="py-2.5">Topic Cluster</th>
                    <th className="py-2.5">Difficulty</th>
                    <th className="py-2.5">Topic Review Notes</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {problems.map((prob) => (
                    <tr key={prob.id} className="group">
                      <td className="py-3">
                        <button
                          onClick={() => onToggleProblemComplete(prob.id)}
                          className="text-gray-500 hover:text-indigo-400 cursor-pointer"
                        >
                          {prob.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-950/20" />
                          ) : (
                            <Circle className="w-5 h-5 text-gray-600 hover:text-indigo-400" />
                          )}
                        </button>
                      </td>
                      <td className="py-3 font-medium text-gray-200">
                        <span className={prob.completed ? "line-through text-gray-500" : ""}>{prob.title}</span>
                      </td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] text-gray-400">
                          {prob.category}
                        </span>
                      </td>
                      <td className="py-3">
                        <span
                          className={`font-mono text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                            prob.difficulty === "Easy"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : prob.difficulty === "Medium"
                                ? "bg-yellow-500/10 text-yellow-400"
                                : "bg-red-500/10 text-red-400"
                          }`}
                        >
                          {prob.difficulty}
                        </span>
                      </td>
                      <td className="py-3 text-gray-500 max-w-xs truncate italic">
                        {prob.notes || "None added"}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => openNotesModal(prob)}
                          className="text-[10px] font-mono text-indigo-400 bg-indigo-500/5 hover:bg-indigo-600/10 px-2.5 py-1.5 rounded border border-indigo-500/15 cursor-pointer"
                        >
                          Edit Notes
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: resume paste panel */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 glass-panel space-y-4">
              <div className="flex gap-2.5 items-center">
                <FileText className="w-5 h-5 text-indigo-400" />
                <h3 className="text-sm font-semibold font-display text-white">ATS CV Analyzer</h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Paste raw plain text from your curriculum vitae draft (including skills list and work summaries). Gemini instantly rates your match scale and formats real placement drill prompts.
              </p>

              <div className="space-y-3 text-xs text-gray-400">
                <div>
                  <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1.5">Target Placement Role</label>
                  <input
                    type="text"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full glass-input px-3.5 py-2 text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1.5">CV Text Extract</label>
                  <textarea
                    rows={8}
                    placeholder="E.g. Divya Meenakshi, btech. Experienced with Node.js, Express, React, and Python. Built simple database modules..."
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    className="w-full glass-input p-3.5"
                    required
                  />
                </div>

                <button
                  onClick={triggerAtsCheck}
                  disabled={loadingAts || !resumeText.trim()}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                  <span>{loadingAts ? "Performing keyword audits..." : "Begin ATS Diagnostics Match"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: ATS diagnosis results display */}
          <div className="lg:col-span-6">
            {(atsResult || loadingAts) && (
              <div className="bg-[#0b0b10] border border-indigo-500/20 rounded-2xl p-5 md:p-6 glass-panel relative">
                <div className="absolute top-2 right-2 text-[10px] font-mono text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-full uppercase">
                  ATS AUDIT REPORT
                </div>
                <div className="flex gap-2 items-center mb-4">
                  <Award className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-sm font-semibold text-white">Audit Diagnostics & Interview Prep</h3>
                </div>

                {loadingAts ? (
                  <div className="space-y-3 animate-pulse">
                    <div className="h-4 bg-white/5 rounded w-1/3" />
                    <div className="h-28 bg-white/5 rounded" />
                    <div className="h-4 bg-white/5 rounded w-1/2" />
                  </div>
                ) : (
                  <div className="prose prose-invert prose-sm text-xs text-gray-300 leading-relaxed font-sans space-y-4 whitespace-pre-wrap">
                    {atsResult}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Manual Notes editor modal popup */}
      {selectedProbId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b0b10] border border-indigo-500/30 rounded-2xl p-6 w-full max-w-sm glass-panel space-y-4">
            <h3 className="text-sm font-bold text-white">Edit Conceptual Review Notes</h3>
            <p className="text-xs text-gray-400">Add key implementation hints or space complexity shortcuts you discovered.</p>
            <textarea
              rows={4}
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              className="w-full glass-input p-3 text-xs"
              placeholder="e.g. Optimized using hash maps. O(n) runtime and O(n) extra space mapping."
            />
            <div className="flex justify-end gap-3.5">
              <button
                onClick={() => setSelectedProbId(null)}
                className="px-4 py-2 rounded bg-white/5 text-[11px]"
              >
                Cancel
              </button>
              <button
                onClick={saveProblemNotes}
                className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-[11px]"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
