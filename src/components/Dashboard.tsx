import React from "react";
import { Task, Goal, PomodoroLog, UserStats } from "../types";
import { 
  Zap, Award, Gift, TrendingUp, Clock, BookOpen, 
  ChevronRight, ArrowRight, Play, CheckCircle2, RotateCcw, HelpCircle, GraduationCap
} from "lucide-react";
import { motion } from "motion/react";

interface DashboardProps {
  stats: UserStats;
  tasks: Task[];
  goals: Goal[];
  pomodoroLogs: PomodoroLog[];
  onNavigate: (tab: string) => void;
  onToggleTaskComplete: (id: string) => void;
}

export default function Dashboard({ 
  stats, 
  tasks, 
  goals, 
  pomodoroLogs, 
  onNavigate, 
  onToggleTaskComplete 
}: DashboardProps) {
  
  // Calculations
  const incompleteTasks = tasks.filter(t => !t.completed);
  const completedTasksCount = tasks.filter(t => t.completed).length;
  
  // Calculate rolling weekly focus minutes
  const totalFocusMins = pomodoroLogs.reduce((acc, log) => acc + log.duration, 0);
  
  // Calculate current level percentage progress
  const levelProgressPercent = Math.min(Math.round((stats.xp / stats.xpToNextLevel) * 100), 100);

  // Focus quality rating
  const focusScore = stats.totalFocusMins > 0 
    ? Math.round((pomodoroLogs.reduce((sum, log) => sum + (log.qualityScore * 20), 0) / pomodoroLogs.length) || 85)
    : 85;

  return (
    <div className="space-y-6">
      {/* Welcome banner with micro animations */}
      <div className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-[#0c0c16] p-6 md:p-8">
        <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-indigo-500/10 to-transparent blur-[80px]" />
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs text-indigo-300 font-mono">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Aether Cognitive Core Active</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-display font-medium text-white tracking-tight">
              Welcome back to your Focus Zone.
            </h1>
            <p className="text-gray-400 text-sm max-w-xl">
              You are currently holding a <strong className="text-indigo-400 font-mono">{stats.streak}-day study streak</strong>. Prepare for placements with your curated tasks below.
            </p>
          </div>
          <div className="md:col-span-4 flex justify-end gap-3">
            <button
              onClick={() => onNavigate("pomodoro")}
              className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center gap-2 transition-all shadow-lg hover:shadow-indigo-600/30 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Start Flow Blocks</span>
            </button>
            <button
              onClick={() => onNavigate("recovery")}
              className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-medium text-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Recovery Triage</span>
            </button>
          </div>
        </div>
      </div>

      {/* Gamification Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Scholar Rank / Level */}
        <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 flex flex-col justify-between glass-panel">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-mono text-gray-500">SCHOLAR RANK</span>
            <div className="w-7 h-7 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-bold font-display text-white">Level {stats.level}</span>
            <p className="text-[11px] text-gray-500 font-mono">Expert Academic Planner</p>
          </div>
          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between text-[10px] font-mono text-gray-400">
              <span>{stats.xp} XP</span>
              <span>{stats.xpToNextLevel} XP</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${levelProgressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Study Streak */}
        <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 flex flex-col justify-between glass-panel">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-mono text-gray-500">STUDY STREAK</span>
            <div className="w-7 h-7 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 border border-orange-500/20">
              <Zap className="w-4 h-4 fill-orange-400" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold font-display text-white">{stats.streak} Days</span>
              <span className="text-xs text-orange-400 animate-pulse font-mono">Active</span>
            </div>
            <p className="text-[11px] text-gray-500 font-mono">Keep working daily to trigger multiplier bonuses</p>
          </div>
          <div className="mt-4 flex gap-1">
            {Array.from({ length: 7 }).map((_, i) => {
              const active = i < stats.streak;
              return (
                <div 
                  key={i} 
                  className={`flex-1 h-2 rounded-full ${active ? "bg-gradient-to-r from-orange-400 to-amber-500 shadow-sm" : "bg-white/5"}`} 
                />
              );
            })}
          </div>
        </div>

        {/* Focus Coins */}
        <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 flex flex-col justify-between glass-panel">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-mono text-gray-500">COINS & COGNITION</span>
            <div className="w-7 h-7 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-400 border border-yellow-500/20">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-bold font-display text-yellow-500">{stats.focusCoins} Coins</span>
            <p className="text-[11px] text-gray-400 font-mono">Exchangeable for custom visual themes.</p>
          </div>
          <p className="text-[10px] text-gray-500 mt-4 italic font-mono">✦ Spent 30 coins on Lofi synth pack</p>
        </div>

        {/* Focus Score */}
        <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 flex flex-col justify-between glass-panel">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-mono text-gray-500">WEEKLY FOCUS SCORE</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-bold font-display text-emerald-400">{focusScore} / 100</span>
            <p className="text-[11px] text-gray-500 font-mono">Calculated from raw session quality logs</p>
          </div>
          <div className="mt-4 flex justify-between items-center text-[10px] text-gray-400 font-mono block">
            <span>Focused Mins: {totalFocusMins}m</span>
            <span>Blocks: {pomodoroLogs.length}</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Checklist & Secondary Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Tasks and Active Agenda */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 glass-panel">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-base font-semibold font-display text-white">Active Syllabus Agenda</h2>
                <p className="text-xs text-gray-500">Track and lock your high-priority items</p>
              </div>
              <button
                onClick={() => onNavigate("planner")}
                className="text-xs font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Full Planner UI</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Tasks list */}
            {incompleteTasks.length === 0 ? (
              <div className="py-8 text-center sm:py-12">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2 opacity-60" />
                <p className="text-sm font-medium text-gray-300">All caught up! Dynamic agendas completed.</p>
                <p className="text-xs text-gray-500 mt-1">Generate a new custom routine using AI planner.</p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {incompleteTasks.slice(0, 4).map((task) => (
                  <div key={task.id} className="py-3.5 flex items-center justify-between gap-4 group">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => onToggleTaskComplete(task.id)}
                        className="w-[20px] h-[20px] rounded-[5px] border border-white/20 hover:border-indigo-400 transition-colors flex items-center justify-center cursor-pointer text-transparent hover:text-indigo-400"
                      >
                        <CheckCircle2 className="w-4 h-4 scale-75" />
                      </button>
                      <div>
                        <span className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">
                          {task.title}
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-mono text-gray-400 border border-white/5">
                            {task.subject}
                          </span>
                          <span className={`text-[9px] font-mono ${task.priority === "high" ? "text-red-400" : task.priority === "medium" ? "text-yellow-400" : "text-gray-400"}`}>
                            • {task.priority.toUpperCase()} PRIORITY
                          </span>
                          <span className="text-[9px] font-mono text-gray-500">
                            • {task.dueDate}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-indigo-400 bg-indigo-500/5 px-2 py-1 rounded border border-indigo-500/10">
                      +{task.xpValue} XP
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Advisor Panel */}
          <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 glass-panel relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-[#222233] leading-none select-none">
              GEMINI COGNITIVE ADVISOR
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-2.5 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 flex-1">
                <h3 className="text-sm font-semibold text-white">Daily Study Path Insights</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Based on your performance log, your retention peaks during the <strong className="text-indigo-300">morning Pomodoro sprints</strong>. Try scheduling Operating Systems PYQs tomorrow between 9:00 AM - 11:00 AM.
                </p>
                <div className="pt-2 flex gap-4">
                  <button 
                    onClick={() => onNavigate("voice")}
                    className="text-xs font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Activate Voice Coach</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => onNavigate("revision")}
                    className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Spaced Revision Engine</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Mini Widgets (Heatmap snippet & Goals) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Group study quick access */}
          <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 glass-panel">
            <h3 className="text-sm font-semibold font-display text-white mb-3">Interactive Study Squads</h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-medium text-gray-300">🚀 FAANG Placements 2026</h4>
                  <span className="text-[10px] text-indigo-400 font-mono">12 Online • Pomodoro active</span>
                </div>
                <button 
                  onClick={() => onNavigate("groups")}
                  className="px-2.5 py-1 rounded bg-[#0d0d14] border border-white/10 text-[10px] text-gray-300 hover:text-white hover:border-indigo-500 transition-colors cursor-pointer"
                >
                  Join
                </button>
              </div>
              <div className="p-3 rounded-lg bg-white/2 border border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-medium text-gray-300">📚 GATE CS study hub</h4>
                  <span className="text-[10px] text-gray-500 font-mono">8 Online</span>
                </div>
                <button 
                  onClick={() => onNavigate("groups")}
                  className="px-2.5 py-1 rounded bg-[#0d0d14] border border-white/10 text-[10px] text-gray-300 hover:text-white hover:border-indigo-500 transition-colors cursor-pointer"
                >
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Goal Mastery progress */}
          <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 glass-panel">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold font-display text-white">Syllabus Milestones</h3>
              <button 
                onClick={() => onNavigate("planner")}
                className="text-[10px] font-mono text-gray-500 hover:text-indigo-400"
              >
                Edit
              </button>
            </div>
            <div className="space-y-4">
              {goals.map((goal) => {
                const percentPercent = Math.min(Math.round((goal.completedMins / goal.targetMins) * 100), 100);
                return (
                  <div key={goal.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-gray-300">{goal.title}</span>
                      <span className="text-indigo-400 font-mono">{percentPercent}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-indigo-500 h-full rounded-full" 
                        style={{ width: `${percentPercent}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] text-gray-500 font-mono">
                      <span>{Math.round(goal.completedMins / 60)}h done</span>
                      <span>Target: {Math.round(goal.targetMins / 60)}h</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
