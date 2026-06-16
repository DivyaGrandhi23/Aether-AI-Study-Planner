import React, { useState } from "react";
import { Task } from "../types";
import { Sparkles, RefreshCw, AlertTriangle, Check, BookOpen, ShieldAlert } from "lucide-react";

interface RecoveryPlanProps {
  tasks: Task[];
  onBalanceLoad: () => void;
}

export default function RecoveryPlan({ tasks, onBalanceLoad }: RecoveryPlanProps) {
  const [aiOutput, setAiOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadBalanced, setLoadBalanced] = useState(false);

  // Identify overdue tasks (incomplete, due date in the past)
  // Let's assume tasks with due date older than today
  const todayStr = new Date().toISOString().split("T")[0];
  const missedTasks = tasks.filter((t) => !t.completed && t.dueDate < todayStr);

  const triggerAIRecovery = async () => {
    setLoading(true);
    setAiOutput("");
    try {
      const response = await fetch("/api/gemini/recovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          missedTasks: missedTasks.map((t) => ({ title: t.title, subject: t.subject })),
          currentLoad: tasks.filter((t) => !t.completed).map((t) => t.title),
        }),
      });

      const data = await response.json();
      setAiOutput(data.result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInstantBalance = () => {
    onBalanceLoad();
    setLoadBalanced(true);
    setTimeout(() => setLoadBalanced(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto py-2">
      {/* Shame-Free Alert Warning block */}
      <div className="bg-[#0b0b10] border border-red-500/20 rounded-3xl p-6 glass-panel relative overflow-hidden text-center space-y-4">
        <div className="absolute top-0 left-0 w-full h-[5px] bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500" />
        
        <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 border border-red-500/20 mx-auto">
          <ShieldAlert className="w-6 h-6" />
        </div>

        <div className="space-y-1">
          <h2 className="text-lg font-bold font-display text-white">Missed Schedule Recovery Space</h2>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Missed a task block? <strong className="text-indigo-400">Zero guilt allowed.</strong> Procrastination is a emotional regulation issue, not laziness. Let's recalibrate.
          </p>
        </div>

        {/* List of missed logs */}
        {missedTasks.length === 0 ? (
          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 text-xs text-emerald-400 font-medium">
            ✔ Spectacular! You have zero accumulated overdue syllabus tasks.
          </div>
        ) : (
          <div className="space-y-2.5">
            <span className="text-[10px] font-mono text-gray-500 block uppercase">Overdue Syllabus Clusters:</span>
            <div className="bg-[#12121e] border border-white/5 rounded-2xl p-4 divide-y divide-white/5 text-left text-xs">
              {missedTasks.map((task) => (
                <div key={task.id} className="py-2.5 flex justify-between items-center gap-4">
                  <div>
                    <h4 className="font-medium text-gray-200">{task.title}</h4>
                    <span className="text-[10px] text-gray-500 font-mono">Originally due: {task.dueDate}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-[9px] font-mono text-red-400 uppercase font-bold">
                    {task.subject}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={triggerAIRecovery}
                disabled={loading}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 disabled:opacity-50 text-white font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer border border-indigo-400/20"
              >
                <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                <span>{loading ? "Recalculating Load..." : "Consult AI Recovery Strategy"}</span>
              </button>

              <button
                onClick={handleInstantBalance}
                className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{loadBalanced ? "Workload Balanced!" : "Push Missed to Tomorrow"}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* AI Strategy output container */}
      {(aiOutput || loading) && (
        <div className="bg-[#0b0b10] border border-indigo-500/20 rounded-2xl p-5 md:p-6 glass-panel relative">
          <div className="absolute top-2 right-2 text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full uppercase">
            CALM ROADMAP OUTLINE
          </div>
          <div className="flex gap-2 items-center mb-4">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-semibold font-display text-white">Your Shame-Free Study Correction Strategy</h3>
          </div>

          {loading ? (
            <div className="space-y-3 py-2 animate-pulse">
              <div className="h-4 bg-white/5 rounded w-1/4" />
              <div className="h-24 bg-white/5 rounded" />
              <div className="h-4 bg-white/5 rounded w-1/3" />
            </div>
          ) : (
            <div className="prose prose-invert prose-sm text-xs text-gray-300 leading-relaxed font-sans space-y-4 whitespace-pre-wrap">
              {aiOutput}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
