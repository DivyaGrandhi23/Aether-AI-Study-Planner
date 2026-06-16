import React, { useState } from "react";
import { Sparkles, Calendar, Plus, Trash2, Check, Clock, AlertTriangle } from "lucide-react";
import { Task, Goal } from "../types";

interface AIPlannerProps {
  tasks: Task[];
  goals: Goal[];
  onAddTask: (task: Omit<Task, "id" | "completed">) => void;
  onAddGoal: (goal: Omit<Goal, "id" | "completedMins">) => void;
  onDeleteTask: (id: string) => void;
  onDeleteGoal: (id: string) => void;
}

export default function AIPlanner({
  tasks,
  goals,
  onAddTask,
  onAddGoal,
  onDeleteTask,
  onDeleteGoal,
}: AIPlannerProps) {
  // AI Configurator State
  const [examType, setExamType] = useState("Coding Interview Prep");
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [subjectsStr, setSubjectsStr] = useState("Dynamic Programming, OOPS, Graphs");
  const [constraints, setConstraints] = useState("Preparing for FAANG in 60 days, weak with DP concepts.");
  
  const [aiOutput, setAiOutput] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);

  // Manual Creation States
  const [taskTitle, setTaskTitle] = useState("");
  const [taskSubject, setTaskSubject] = useState("");
  const [taskDuration, setTaskDuration] = useState(60);
  const [taskPriority, setTaskPriority] = useState<"low" | "medium" | "high">("medium");
  const [taskDueDate, setTaskDueDate] = useState(new Date().toISOString().split("T")[0]);

  const [goalTitle, setGoalTitle] = useState("");
  const [goalSubject, setGoalSubject] = useState("");
  const [goalTargetHours, setGoalTargetHours] = useState(10);
  const [goalDeadline, setGoalDeadline] = useState(new Date().toISOString().split("T")[0]);

  const handleGenerateTimetable = async () => {
    setLoadingAi(true);
    setAiOutput("");
    try {
      const response = await fetch("/api/gemini/timetable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examType,
          hoursPerDay,
          subjects: subjectsStr.split(",").map((s) => s.trim()),
          constraints,
        }),
      });
      const data = await response.json();
      setAiOutput(data.result);
      
      // Auto-inject a customized task into the student's task manager to simulate real integration!
      onAddTask({
        title: `AI Roadmap Milestone: Study ${subjectsStr.split(",")[0] || "Core Topics"}`,
        subject: examType,
        duration: hoursPerDay * 60,
        priority: "high",
        dueDate: taskDueDate,
        xpValue: 150,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle) return;
    onAddTask({
      title: taskTitle,
      subject: taskSubject || "General Study",
      duration: Number(taskDuration),
      priority: taskPriority,
      dueDate: taskDueDate,
      xpValue: Math.round(Number(taskDuration) * 1.2),
    });
    setTaskTitle("");
    setTaskSubject("");
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle) return;
    onAddGoal({
      title: goalTitle,
      subject: goalSubject || "General Study",
      targetMins: Number(goalTargetHours) * 60,
      deadline: goalDeadline,
    });
    setGoalTitle("");
    setGoalSubject("");
  };

  return (
    <div className="space-y-8">
      {/* 2-Column Dashboard layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: AI Generator & output showcase */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 md:p-6 glass-panel relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[30%] h-full bg-indigo-500/5 blur-[50px]" />
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h2 className="text-base font-semibold font-display text-white">Gemini AI Syllabus Timetable</h2>
            </div>
            <p className="text-xs text-gray-400 mb-6 leading-relaxed">
              Define your parameters. Our AI instantly formulates a weekly roadmap structured with spaced intervals, exam reminders, and automated stress relief blocks.
            </p>

            <div className="space-y-4 font-sans text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-gray-500 mb-1.5 uppercase">Exam or Goal Domain</label>
                  <select
                    value={examType}
                    onChange={(e) => setExamType(e.target.value)}
                    className="w-full glass-input px-3.5 py-2 text-xs focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="Coding Interview Prep">Coding Interview Prep / Placement</option>
                    <option value="UPSC CSE">UPSC Civil Services Exam</option>
                    <option value="GATE CS">GATE Computer Science</option>
                    <option value="JEE / NEET">JEE / NEET Entrance</option>
                    <option value="GRE / GMAT">GRE / GMAT / CAT</option>
                    <option value="College Semester Exam">College Semester Exam</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-gray-500 mb-1.5 uppercase">Available study speed (hrs/day)</label>
                  <input
                    type="number"
                    min="1"
                    max="16"
                    value={hoursPerDay}
                    onChange={(e) => setHoursPerDay(Number(e.target.value))}
                    className="w-full glass-input px-3.5 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-500 mb-1.5 uppercase">Subject Focus Areas (separated by comma)</label>
                <input
                  type="text"
                  placeholder="e.g. Operating Systems, DBMS Indexing, DP Recurrence"
                  value={subjectsStr}
                  onChange={(e) => setSubjectsStr(e.target.value)}
                  className="w-full glass-input px-3.5 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-500 mb-1.5 uppercase">Syllabus Limitations & Notes (Passed to Gemini)</label>
                <textarea
                  placeholder="Need to finish Laxmikanth chapters 1-5; weak with greedy algorithms."
                  rows={2}
                  value={constraints}
                  onChange={(e) => setConstraints(e.target.value)}
                  className="w-full glass-input px-3.5 py-2 text-xs"
                />
              </div>

              <button
                onClick={handleGenerateTimetable}
                disabled={loadingAi}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 disabled:opacity-50 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-indigo-500/20 cursor-pointer border border-indigo-400/20"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{loadingAi ? "Analyzing Syllabus metrics..." : "Generate AI Spaced Timetable"}</span>
              </button>
            </div>
          </div>

          {/* AI Roadmap Output Display */}
          {(aiOutput || loadingAi) && (
            <div className="bg-[#0b0b10] border border-indigo-500/20 rounded-2xl p-5 md:p-6 glass-panel relative">
              <div className="absolute top-2 right-2 text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full">
                AI COGNITIVE ROADMAP
              </div>
              <h3 className="text-sm font-semibold font-display text-white mb-4">Your Tailored Study Outline</h3>

              {loadingAi ? (
                <div className="space-y-3 py-4 animate-pulse">
                  <div className="h-4 bg-white/5 rounded w-1/3" />
                  <div className="h-20 bg-white/5 rounded" />
                  <div className="h-4 bg-white/5 rounded w-1/2" />
                  <div className="h-16 bg-white/5 rounded" />
                </div>
              ) : (
                <div className="prose prose-invert prose-sm max-w-none text-xs text-gray-300 space-y-4 font-sans leading-relaxed whitespace-pre-wrap">
                  {aiOutput}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right column: Manual schedulers and lists */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Task creation */}
          <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 glass-panel">
            <h3 className="text-sm font-semibold font-display text-white mb-4">Add Manual Study Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-3.5 text-xs text-gray-300">
              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Task Title</label>
                <input
                  type="text"
                  placeholder="e.g. Master Binary Tree recursion"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="w-full glass-input px-3 py-1.5 focus:border-indigo-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Subject</label>
                  <input
                    type="text"
                    placeholder="Subject Name"
                    value={taskSubject}
                    onChange={(e) => setTaskSubject(e.target.value)}
                    className="w-full glass-input px-3 py-1.5"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Duration (mins)</label>
                  <input
                    type="number"
                    value={taskDuration}
                    onChange={(e) => setTaskDuration(Number(e.target.value))}
                    className="w-full glass-input px-3 py-1.5"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e: any) => setTaskPriority(e.target.value)}
                    className="w-full glass-input px-2 py-1.5"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Due Date</label>
                  <input
                    type="date"
                    value={taskDueDate}
                    onChange={(e) => setTaskDueDate(e.target.value)}
                    className="w-full glass-input px-2 py-1.5"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add Task Block</span>
              </button>
            </form>
          </div>

          {/* Quick Goal creation */}
          <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 glass-panel">
            <h3 className="text-sm font-semibold font-display text-white mb-4">Milestone Hour Goals</h3>
            <form onSubmit={handleCreateGoal} className="space-y-3.5 text-xs text-gray-400">
              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Goal Indicator Name</label>
                <input
                  type="text"
                  placeholder="e.g. Master Greedy algos"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  className="w-full glass-input px-3 py-1.5"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Subject</label>
                  <input
                    type="text"
                    value={goalSubject}
                    onChange={(e) => setGoalSubject(e.target.value)}
                    className="w-full glass-input px-3 py-1.5"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Target Hours</label>
                  <input
                    type="number"
                    value={goalTargetHours}
                    onChange={(e) => setGoalTargetHours(Number(e.target.value))}
                    className="w-full glass-input px-3 py-1.5"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Initiate Longterm Milestone</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Task management sheet list */}
      <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-5 glass-panel">
        <h3 className="text-sm font-semibold font-display text-white mb-4">All Registered Timetable Items</h3>
        <div className="overflow-x-auto text-xs text-gray-300">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-gray-500 font-mono text-[10px] uppercase">
                <th className="py-2.5">Agenda Task</th>
                <th className="py-2.5">Subject Cluster</th>
                <th className="py-2.5">Est. Duration</th>
                <th className="py-2.5">Priority</th>
                <th className="py-2.5">Due Time</th>
                <th className="py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {tasks.map((task) => (
                <tr key={task.id} className="group">
                  <td className="py-3 font-medium text-gray-200">
                    <span className={task.completed ? "line-through text-gray-500" : ""}>{task.title}</span>
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px]">
                      {task.subject}
                    </span>
                  </td>
                  <td className="py-3 text-gray-400">{task.duration}m</td>
                  <td className="py-3">
                    <span className={`capitalize ${task.priority === "high" ? "text-red-400" : task.priority === "medium" ? "text-yellow-400" : "text-gray-400"}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="py-3 text-gray-500 font-mono">{task.dueDate}</td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="p-1 rounded text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
