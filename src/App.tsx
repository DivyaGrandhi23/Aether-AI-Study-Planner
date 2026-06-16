import React, { useState, useEffect } from "react";
import { 
  Cpu, LayoutDashboard, Calendar, Clock, BarChart2, 
  RotateCcw, RefreshCw, MessageSquare, Briefcase, GraduationCap,
  Sparkles, Award, Zap, LogOut, ChevronRight, Menu, X, User, Users
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Task, Goal, PomodoroLog, CodingProblem, UserStats, StudyGroup, GroupMessage, AppState } from "./types";

// Import custom page modules
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import AIPlanner from "./components/AIPlanner";
import Pomodoro from "./components/Pomodoro";
import StudyHeatmap from "./components/StudyHeatmap";
import RevisionEngine from "./components/RevisionEngine";
import RecoveryPlan from "./components/RecoveryPlan";
import VoiceCoach from "./components/VoiceCoach";
import PlacementPrep from "./components/PlacementPrep";
import StudyGroups from "./components/StudyGroups";

export default function App() {
  const [view, setView] = useState<string>("landing");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Core synchronized State
  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [pomodoroLogs, setPomodoroLogs] = useState<PomodoroLog[]>([]);
  const [codingProblems, setCodingProblems] = useState<CodingProblem[]>([]);
  const [stats, setStats] = useState<UserStats>({
    level: 1,
    xp: 0,
    xpToNextLevel: 1000,
    focusCoins: 0,
    streak: 1,
    totalFocusMins: 0,
    achievements: []
  });
  const [studyGroups, setStudyGroups] = useState<StudyGroup[]>([]);
  const [loadingState, setLoadingState] = useState(true);

  // Load state from fullstack database file on mount
  useEffect(() => {
    async function loadDb() {
      try {
        const response = await fetch("/api/state");
        const data: AppState = await response.json();
        setTasks(data.tasks);
        setGoals(data.goals);
        setPomodoroLogs(data.pomodoroLogs);
        setCodingProblems(data.codingProblems);
        setStats(data.stats);
        setStudyGroups(data.studyGroups);
      } catch (err) {
        console.error("Could not fetch backing state database: ", err);
      } finally {
        setLoadingState(false);
      }
    }
    loadDb();
  }, []);

  // Sync state to backend file storage
  const syncStateToBackend = async (currentTasks: Task[], currentGoals: Goal[], currentLogs: PomodoroLog[], currentProblems: CodingProblem[], currentStats: UserStats, currentGroups: StudyGroup[]) => {
    try {
      const payload: AppState = {
        tasks: currentTasks,
        goals: currentGoals,
        pomodoroLogs: currentLogs,
        codingProblems: currentProblems,
        stats: currentStats,
        studyGroups: currentGroups,
      };
      await fetch("/api/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Failed to sync database coordinates to backend server: ", err);
    }
  };

  // Gamified XP allocator and Level Up controller
  const addXP = (amount: number, customStats?: UserStats): UserStats => {
    const currentStats = customStats || stats;
    let newXp = currentStats.xp + amount;
    let currentLevel = currentStats.level;
    let currentXpTarget = currentStats.xpToNextLevel;
    let coinsEarned = 0;

    while (newXp >= currentXpTarget) {
      newXp -= currentXpTarget;
      currentLevel += 1;
      currentXpTarget = Math.round(currentXpTarget * 1.35);
      coinsEarned += 100; // level up bonus reward
    }

    return {
      ...currentStats,
      level: currentLevel,
      xp: newXp,
      xpToNextLevel: currentXpTarget,
      focusCoins: currentStats.focusCoins + coinsEarned,
    };
  };

  // State mutators
  const handleToggleTaskComplete = (id: string) => {
    let xpGained = 0;
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        const isNowCompleted = !task.completed;
        if (isNowCompleted) xpGained = task.xpValue;
        return { ...task, completed: isNowCompleted };
      }
      return task;
    });

    const updatedStats = xpGained > 0 ? addXP(xpGained) : stats;
    setTasks(updatedTasks);
    setStats(updatedStats);
    syncStateToBackend(updatedTasks, goals, pomodoroLogs, codingProblems, updatedStats, studyGroups);
  };

  const handleAddTask = (newTask: Omit<Task, "id" | "completed">) => {
    const freshTask: Task = {
      ...newTask,
      id: `task-${Date.now()}`,
      completed: false,
    };
    const updatedTasks = [freshTask, ...tasks];
    setTasks(updatedTasks);
    syncStateToBackend(updatedTasks, goals, pomodoroLogs, codingProblems, stats, studyGroups);
  };

  const handleDeleteTask = (id: string) => {
    const updatedTasks = tasks.filter((t) => t.id !== id);
    setTasks(updatedTasks);
    syncStateToBackend(updatedTasks, goals, pomodoroLogs, codingProblems, stats, studyGroups);
  };

  const handleAddGoal = (newGoal: Omit<Goal, "id" | "completedMins">) => {
    const freshGoal: Goal = {
      ...newGoal,
      id: `goal-${Date.now()}`,
      completedMins: 0,
    };
    const updatedGoals = [...goals, freshGoal];
    setGoals(updatedGoals);
    syncStateToBackend(tasks, updatedGoals, pomodoroLogs, codingProblems, stats, studyGroups);
  };

  const handleDeleteGoal = (id: string) => {
    const updatedGoals = goals.filter((g) => g.id !== id);
    setGoals(updatedGoals);
    syncStateToBackend(tasks, updatedGoals, pomodoroLogs, codingProblems, stats, studyGroups);
  };

  const handleAddPomodoroLog = (newLog: Omit<PomodoroLog, "id" | "date">) => {
    const todayStr = new Date().toISOString().split("T")[0];
    const freshLog: PomodoroLog = {
      ...newLog,
      id: `p-${Date.now()}`,
      date: todayStr,
    };
    const updatedLogs = [freshLog, ...pomodoroLogs];

    // Award +50 XP and +25 Focus Coins for every completed timerblock session
    let updatedStats = {
      ...stats,
      focusCoins: stats.focusCoins + 25,
      totalFocusMins: stats.totalFocusMins + newLog.duration,
    };
    updatedStats = addXP(50, updatedStats);

    setPomodoroLogs(updatedLogs);
    setStats(updatedStats);
    setTasks(tasks); // trigger sync
    syncStateToBackend(tasks, goals, updatedLogs, codingProblems, updatedStats, studyGroups);
  };

  const handleToggleProblemComplete = (id: string) => {
    let xpGained = 0;
    const updatedProblems = codingProblems.map((prob) => {
      if (prob.id === id) {
        const isNowCompleted = !prob.completed;
        if (isNowCompleted) xpGained = 100; // award 100 XP for mastering a DSA challenge!
        return { ...prob, completed: isNowCompleted, dateCompleted: isNowCompleted ? new Date().toISOString().split("T")[0] : undefined };
      }
      return prob;
    });

    const updatedStats = xpGained > 0 ? addXP(xpGained) : stats;
    setCodingProblems(updatedProblems);
    setStats(updatedStats);
    syncStateToBackend(tasks, goals, pomodoroLogs, updatedProblems, updatedStats, studyGroups);
  };

  const handleAddProblemNotes = (id: string, notes: string) => {
    const updatedProblems = codingProblems.map((prob) => {
      if (prob.id === id) {
        return { ...prob, notes };
      }
      return prob;
    });
    setCodingProblems(updatedProblems);
    syncStateToBackend(tasks, goals, pomodoroLogs, updatedProblems, stats, studyGroups);
  };

  const handleSendMessage = (groupId: string, message: Omit<GroupMessage, "id" | "timestamp">) => {
    const updatedGroups = studyGroups.map((g) => {
      if (g.id === groupId) {
        const freshMsg: GroupMessage = {
          ...message,
          id: `m-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        return {
          ...g,
          messages: [...g.messages, freshMsg],
        };
      }
      return g;
    });
    setStudyGroups(updatedGroups);
    // Silent background state backup
    syncStateToBackend(tasks, goals, pomodoroLogs, codingProblems, stats, updatedGroups);
  };

  // One-click Priority Workload redistribution: Pushes all missed items to tomorrow
  const handleBalanceMissedToTomorrow = () => {
    const tomorrowStr = new Date();
    tomorrowStr.setDate(tomorrowStr.getDate() + 1);
    const tomorrowStrFormatted = tomorrowStr.toISOString().split("T")[0];

    const todayStr = new Date().toISOString().split("T")[0];
    const updatedTasks = tasks.map((task) => {
      if (!task.completed && task.dueDate < todayStr) {
        return { ...task, dueDate: tomorrowStrFormatted };
      }
      return task;
    });

    setTasks(updatedTasks);
    syncStateToBackend(updatedTasks, goals, pomodoroLogs, codingProblems, stats, studyGroups);
  };

  // Nav items list
  const navItems = [
    { id: "dashboard", label: "Dashboard Hub", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "planner", label: "AI Calendar Planner", icon: <Calendar className="w-4 h-4" /> },
    { id: "pomodoro", label: "Pomodoro Spaces", icon: <Clock className="w-4 h-4" /> },
    { id: "heatmap", label: "Consistent Heatmaps", icon: <BarChart2 className="w-4 h-4" /> },
    { id: "revision", label: "Memory Flashcards", icon: <RefreshCw className="w-4 h-4" /> },
    { id: "recovery", label: "Recovery Plan", icon: <RotateCcw className="w-4 h-4" /> },
    { id: "voice", label: "AI Voice Coach", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "placement", label: "DSA & ATS Diagnostic", icon: <Briefcase className="w-4 h-4" /> },
    { id: "groups", label: "Study Rooms Co-Work", icon: <Users className="w-4 h-4" /> },
  ];

  const handleNavigate = (tab: string) => {
    setView(tab);
    setMobileMenuOpen(false);
  };

  // View Router
  const renderContentView = () => {
    switch (view) {
      case "dashboard":
        return (
          <Dashboard
            stats={stats}
            tasks={tasks}
            goals={goals}
            pomodoroLogs={pomodoroLogs}
            onNavigate={handleNavigate}
            onToggleTaskComplete={handleToggleTaskComplete}
          />
        );
      case "planner":
        return (
          <AIPlanner
            tasks={tasks}
            goals={goals}
            onAddTask={handleAddTask}
            onAddGoal={handleAddGoal}
            onDeleteTask={handleDeleteTask}
            onDeleteGoal={handleDeleteGoal}
          />
        );
      case "pomodoro":
        return <Pomodoro onAddPomodoroLog={handleAddPomodoroLog} />;
      case "heatmap":
        return <StudyHeatmap pomodoroLogs={pomodoroLogs} />;
      case "revision":
        return <RevisionEngine />;
      case "recovery":
        return <RecoveryPlan tasks={tasks} onBalanceLoad={handleBalanceMissedToTomorrow} />;
      case "voice":
        return <VoiceCoach />;
      case "placement":
        return (
          <PlacementPrep
            problems={codingProblems}
            onToggleProblemComplete={handleToggleProblemComplete}
            onAddProblemNotes={handleAddProblemNotes}
          />
        );
      case "groups":
        return <StudyGroups groups={studyGroups} onSendMessage={handleSendMessage} />;
      default:
        return <Dashboard stats={stats} tasks={tasks} goals={goals} pomodoroLogs={pomodoroLogs} onNavigate={handleNavigate} onToggleTaskComplete={handleToggleTaskComplete} />;
    }
  };

  if (view === "landing") {
    return <LandingPage onEnterApp={() => setView("dashboard")} />;
  }

  return (
    <div className="min-h-screen bg-[#030303] text-gray-100 font-sans flex flex-col md:flex-row">
      
      {/* Mobile Top Bar */}
      <div className="md:hidden flex justify-between items-center px-4 py-3.5 border-b border-white/5 bg-[#07070b]">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-indigo-400" />
          <span className="font-display font-medium text-sm tracking-widest text-[#fff]">AETHER STUDY</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1 rounded text-gray-400 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Side Navigation bar: Glassmorphic premium Sidebar */}
      <aside className={`w-64 border-r border-white/5 bg-[#06060a] shrink-0 p-5 flex flex-col justify-between absolute md:relative z-40 h-full md:h-auto duration-300 md:translate-x-0 ${
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}>
        <div className="space-y-6">
          {/* Logo brand */}
          <div className="flex items-center gap-2 px-1">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-bold text-sm tracking-wider block text-white">AETHER PLAN</span>
              <span className="text-[9px] font-mono text-indigo-400 tracking-widest block mt-[-2px]">COGNITIVE CORE</span>
            </div>
          </div>

          {/* Nav Item blocks */}
          <nav className="space-y-1.5 font-sans">
            <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest block px-1 mb-2">Workspace</span>
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-3 transition-all cursor-pointer ${
                    active
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/15 font-semibold"
                      : "text-gray-400 hover:text-white hover:bg-white/2"
                  }`}
                >
                  <span className={active ? "text-white" : "text-gray-500"}>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Profile Card & Log out */}
        <div className="space-y-4 pt-10">
          <div className="p-3 bg-white/3 rounded-2xl border border-white/5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white uppercase font-mono">
              DM
            </div>
            <div className="flex-1 truncate">
              <span className="text-xs font-semibold text-white block">Divya Meenakshi</span>
              <span className="text-[9px] font-mono text-[#d97706] block">Aura Level {stats.level}</span>
            </div>
          </div>

          <button
            onClick={() => setView("landing")}
            className="w-full px-4 py-2.5 rounded-xl bg-[#1c1c28]/20 border border-white/5 hover:border-red-500/20 text-gray-500 hover:text-red-400 text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Switch to Landing</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 bg-[#020205] min-h-screen p-5 md:p-8 overflow-y-auto z-10">
        {/* Workspace global metric header banner */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-6 mb-6 border-b border-white/5">
          <div>
            <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block">Aether Ecosystem</span>
            <div className="flex gap-2 items-center">
              <h2 className="text-xl font-bold font-display text-white capitalize">{view} Section</h2>
              <span className="px-2 py-0.5 rounded-full bg-[#12121e] border border-emerald-500/15 text-[9px] text-emerald-400 font-mono font-medium animate-pulse">
                ● Live sync active
              </span>
            </div>
          </div>

          {/* Quick Stats indicators */}
          <div className="flex gap-3 text-xs">
            <div className="bg-[#0b0b10] border border-white/5 px-3 py-1.5 rounded-xl flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
              <span className="font-mono text-gray-400">Streak:</span>
              <strong className="text-white">{stats.streak}d</strong>
            </div>
            <div className="bg-[#0b0b10] border border-white/5 px-3 py-1.5 rounded-xl flex items-center gap-2">
              <Award className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-mono text-gray-400">Coins:</span>
              <strong className="text-white">{stats.focusCoins}</strong>
            </div>
          </div>
        </div>

        {/* Dynamic Inner subpage content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContentView()}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}
