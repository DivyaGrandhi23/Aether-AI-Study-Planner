import React from "react";
import { BookOpen, Award, Zap, Users, ShieldAlert, Cpu, Sparkles, LogIn, ChevronRight, Check } from "lucide-react";
import { motion } from "motion/react";

interface LandingPageProps {
  onEnterApp: () => void;
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-indigo-400" />,
      title: "AI Cognitive Scheduling",
      desc: "Tailors customized timetables for competitive exams (GATE, UPSC, NEET, GRE) in seconds. Adaptive algorithms shift your slots when you miss a deadline.",
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-400" />,
      title: "One-Click Schedule Recovery",
      desc: "Avoid the shame spiral. If you miss a week, Aether recalculates your workload, schedules dynamic catch-up periods, and prevents burnout.",
    },
    {
      icon: <Award className="w-6 h-6 text-emerald-400" />,
      title: "Spaced Repetition Flashcards",
      desc: "Our Random Revision Engine reminds you of weak topics at scientifically calculated intervals (SM-2 Algorithm), maximizing active retrieval.",
    },
    {
      icon: <Users className="w-6 h-6 text-pink-400" />,
      title: "Interactive Study Rooms",
      desc: "Join real-time virtual squads, chat about tough problems, and run synchronized group Pomodoros to hold yourself accountable.",
    },
    {
      icon: <Cpu className="w-6 h-6 text-cyan-400" />,
      title: "Placement & DSA Drill Kit",
      desc: "Track critical interview concepts. Run ATS diagnostics on your resume drafts and automatically trigger mock interview drills based on missing keywords.",
    },
    {
      icon: <BookOpen className="w-6 h-6 text-violet-400" />,
      title: "Aura Voice Coach",
      desc: "Talk or chat directly with our AI companion powered by Gemini — trained under neuroscientific protocol for supreme focus and cognitive support.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#030303] text-gray-100 font-sans selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-pink-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[30%] w-[30%] h-[40%] rounded-full bg-cyan-900/10 blur-[150px] pointer-events-none" />

      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center border-b border-white/5 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[2px] flex items-center justify-center shadow-lg shadow-indigo-500/10">
            <div className="w-full h-full bg-[#09090e] rounded-[10px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <span className="font-display font-bold text-xl tracking-wide bg-gradient-to-r from-white via-gray-200 to-indigo-300 bg-clip-text text-transparent">
              AETHER
            </span>
            <span className="text-[10px] font-mono block text-indigo-400 tracking-widest mt-[-2px]">
              AI STUDY PLANNER
            </span>
          </div>
        </div>

        <button
          onClick={onEnterApp}
          className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-medium text-sm text-white transition-all shadow-lg hover:shadow-indigo-600/30 flex items-center gap-2 group border border-indigo-400/30 cursor-pointer"
        >
          <span>Launch SaaS App</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-16 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-indigo-300 mb-6 font-mono font-medium backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>Futuristic Cognitive Study SaaS Platform</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-none mb-6">
            Plan smarter. Focus deeper.{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Clobber your Exams.
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
            A premium Study Space that marries Notion's flexible catalog, Duolingo's hyper-focus loop, Forest's game mechanics, and Gemini AI. Custom built for Gen-Z students who refuse to fail.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={onEnterApp}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 font-semibold text-white text-base transition-all shadow-xl hover:shadow-indigo-500/30 flex items-center gap-3 cursor-pointer border border-indigo-400/20"
            >
              <span>Get Started Now (It's Free)</span>
              <Zap className="w-5 h-5 text-amber-300 fill-amber-300" />
            </button>
            <button
              onClick={onEnterApp}
              className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 font-semibold text-gray-300 text-base transition-all"
            >
              Explore Live Demo
            </button>
          </div>
        </motion.div>

        {/* Demo mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative max-w-5xl mx-auto rounded-2xl p-[1px] bg-gradient-to-tr from-indigo-500/30 via-transparent to-pink-500/30 shadow-2xl shadow-indigo-500/5 mt-4"
        >
          <div className="bg-[#0b0b10] rounded-[15px] overflow-hidden border border-white/5 aspect-[16/10] flex flex-col p-4 md:p-6 text-left">
            {/* Window bar */}
            <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="text-xs font-mono text-gray-500 bg-white/5 px-4 py-1 rounded-full border border-white/5">
                aether.study/dashboard/gdivyameenakshi
              </div>
              <div className="w-16" />
            </div>

            <div className="grid grid-cols-12 gap-4 flex-1">
              {/* Sidebar simulation */}
              <div className="col-span-3 border-r border-white/5 pr-4 hidden md:flex flex-col gap-3 font-mono text-xs text-gray-500">
                <div className="bg-[#12121c] p-2.5 rounded-lg border border-indigo-500/20 text-indigo-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                  <span>Dashboard</span>
                </div>
                <div className="p-2.5 rounded-lg hover:bg-white/5 flex items-center gap-2">
                  <span>AI Timetabler</span>
                </div>
                <div className="p-2.5 rounded-lg hover:bg-white/5 flex items-center gap-2">
                  <span>Pomodoro Space</span>
                </div>
                <div className="p-2.5 rounded-lg hover:bg-white/5 flex items-center gap-2">
                  <span>Spaced Flashcards</span>
                </div>
                <div className="p-2.5 rounded-lg hover:bg-white/5 flex items-center gap-2">
                  <span>DSA Interviews</span>
                </div>
                <div className="mt-auto p-2 bg-indigo-500/5 border border-indigo-500/10 rounded-lg text-[10px]">
                  <span className="text-indigo-400 block font-bold">STREAK ALIVE</span>
                  <span>🔥 5 Days Consistent</span>
                </div>
              </div>

              {/* Grid Widgets simulation */}
              <div className="col-span-12 md:col-span-9 flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-[#10101a] p-4 rounded-xl border border-white/5 flex flex-col justify-between">
                    <span className="text-xs font-mono text-gray-500">AURA XP</span>
                    <span className="text-xl font-bold font-display text-indigo-300">1,420 XP</span>
                    <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-[#6366f1] w-[71%] h-full rounded-full" />
                    </div>
                  </div>
                  <div className="bg-[#10101a] p-4 rounded-xl border border-white/5 flex flex-col justify-between">
                    <span className="text-xs font-mono text-gray-500">COINS AVAILABLE</span>
                    <span className="text-xl font-bold font-display text-yellow-400">180 Coins</span>
                    <span className="text-[10px] text-amber-500 font-mono">✦ Level 4 Scholar</span>
                  </div>
                  <div className="bg-[#10101a] p-4 rounded-xl border border-white/5 flex flex-col justify-between">
                    <span className="text-xs font-mono text-gray-500">FOCUS INDEX</span>
                    <span className="text-xl font-bold font-display text-emerald-400">86 / 100</span>
                    <span className="text-[10px] text-emerald-500 font-mono">● Optimal Flow</span>
                  </div>
                </div>

                <div className="bg-[#10101a] p-4 rounded-xl border border-white/5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-indigo-400 font-mono block mb-1">AETHER RECOMMENDATION</span>
                    <h3 className="text-sm font-semibold mb-2">"You have 4 hours allocated for UPSC / Interview prep. Best windows open from 9 AM."</h3>
                  </div>
                  {/* Heatmap simulation */}
                  <div className="mt-4">
                    <span className="text-xs font-mono text-gray-500 block mb-2">Consistency Heatmap:</span>
                    <div className="flex gap-1 flex-wrap">
                      {Array.from({ length: 42 }).map((_, i) => {
                        const shades = ["cell-empty", "cell-low", "cell-mid", "cell-high", "cell-max"];
                        const shade = shades[Math.floor(Math.sin(i) * 2.5 + 2.5)];
                        return (
                          <div
                            key={i}
                            className={`w-4 h-4 rounded-[3px] ${shade === "cell-empty" ? "bg-white/5" : "bg-indigo-500"} opacity-${shade === "cell-empty" ? "20" : shade === "cell-low" ? "40" : shade === "cell-mid" ? "60" : shade === "cell-high" ? "80" : "100"}`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Product Features Showcase */}
      <section className="bg-white/2 pt-20 pb-24 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Core Ecosystem</h2>
            <p className="text-gray-400 max-w-lg mx-auto">
              Everything you need to master competitive syllabus parameters, bypass burnout, and build structural study routine discipline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <div key={i} className="bg-[#0b0b10] border border-white/5 rounded-2xl p-6 glass-panel-hover flex flex-col justify-between">
                <div>
                  <div className="p-3 bg-white/5 rounded-xl w-fit mb-5 border border-white/10">
                    {feat.icon}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-2">{feat.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section split */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Simple Student Plans</h2>
          <p className="text-gray-400 max-w-md mx-auto">Start free and unlock custom study templates as you rise through scholarship tiers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Plan 1 */}
          <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-8 relative flex flex-col justify-between">
            <div>
              <span className="text-indigo-400 font-mono text-xs tracking-wider block mb-1">SCHOLAR BASE</span>
              <h3 className="text-2xl font-bold mb-4">$0 <span className="text-sm font-normal text-gray-500">/ forever</span></h3>
              <p className="text-gray-400 text-sm mb-6">Fully loaded local organizer to jumpstart active syllabus planning.</p>
              <ul className="space-y-3 mb-8">
                {["AI Calendars (10 Gen/mo)", "Pomodoro Trackers + Soundpacks", "Dynamic Consistency Heatmap", "Local Revision Memory"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs text-gray-300">
                    <Check className="w-4 h-4 text-indigo-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={onEnterApp}
              className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-all"
            >
              Get Started
            </button>
          </div>

          {/* Plan 2 */}
          <div className="bg-gradient-to-b from-indigo-950/20 to-black border border-indigo-500/20 rounded-2xl p-8 relative flex flex-col justify-between">
            <div className="absolute top-4 right-4 bg-indigo-600 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              POPULAR
            </div>
            <div>
              <span className="text-indigo-300 font-mono text-xs tracking-wider block mb-1">OLYMPIAD PRO</span>
              <h3 className="text-2xl font-bold mb-4">$6 <span className="text-sm font-normal text-indigo-400">/ month</span></h3>
              <p className="text-gray-400 text-sm mb-6">Unleash advanced full-stack Gemini API memory and custom ATS audits.</p>
              <ul className="space-y-3 mb-8">
                {["Unlimited AI Calendar Planning", "Full Spaced Repetition (no limits)", "Daily Gemini Voice Coach Calls", "ATS Resume Scans & Mock Drills", "Interactive Study Squad access"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs text-gray-300">
                    <Check className="w-4 h-4 text-indigo-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={onEnterApp}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all border border-indigo-400/30 shadow-lg shadow-indigo-600/20"
            >
              Access Pro Features
            </button>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <footer className="border-t border-white/5 py-12 text-center bg-[#06060c] relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs text-gray-500 font-mono">
            &copy; {new Date().getFullYear()} Aether Study SaaS. Crafted elegantly with deep cognitive design protocols.
          </p>
        </div>
      </footer>
    </div>
  );
}
