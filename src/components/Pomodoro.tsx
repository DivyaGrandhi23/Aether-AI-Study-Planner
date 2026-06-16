import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, AlertCircle, Volume2, VolumeX, Sparkles, Star } from "lucide-react";
import { PomodoroLog } from "../types";

interface PomodoroProps {
  onAddPomodoroLog: (log: Omit<PomodoroLog, "id" | "date">) => void;
}

export default function Pomodoro({ onAddPomodoroLog }: PomodoroProps) {
  // Timer State
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [sessionType, setSessionType] = useState<"focus" | "break">("focus");
  const [customMinutes, setCustomMinutes] = useState(25);

  // Sound States
  const [ambientSound, setAmbientSound] = useState<"none" | "cyber" | "rain">("none");
  const [soundVolume, setSoundVolume] = useState(50);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorNodeRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Focus completion logging modal
  const [showLogModal, setShowLogModal] = useState(false);
  const [qualityScore, setQualityScore] = useState(4);
  const [category, setCategory] = useState("Coding Interview Prep");

  // Timer run loop
  useEffect(() => {
    let interval: any = null;

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            // Timer complete!
            setIsActive(false);
            playCompletionChime();
            if (sessionType === "focus") {
              setShowLogModal(true);
            } else {
              // break finished, toggle back to focus
              setSessionType("focus");
              setMinutes(25);
            }
            clearInterval(interval);
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, minutes, seconds, sessionType]);

  // Handle ambient sound synthesis loops using Web Audio API
  useEffect(() => {
    if (ambientSound !== "none" && isActive) {
      startAmbientSynth();
    } else {
      stopAmbientSynth();
    }
    return () => stopAmbientSynth();
  }, [ambientSound, isActive]);

  const toggleTimer = () => {
    setIsActive(!isActive);
    playBell(500, 0.1); // play brief tick feedback sound
  };

  const resetTimer = () => {
    setIsActive(false);
    setMinutes(customMinutes);
    setSeconds(0);
    stopAmbientSynth();
    playBell(300, 0.15);
  };

  const handleSelectRoutineType = (type: "standard" | "deep" | "break") => {
    setIsActive(false);
    if (type === "standard") {
      setSessionType("focus");
      setCustomMinutes(25);
      setMinutes(25);
    } else if (type === "deep") {
      setSessionType("focus");
      setCustomMinutes(50);
      setMinutes(50);
    } else {
      setSessionType("break");
      setCustomMinutes(5);
      setMinutes(5);
    }
    setSeconds(0);
  };

  // Synthesize custom bell signals using Web Audio API
  const playBell = (freq: number, dur: number) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      gain.gain.setValueAtTime(soundVolume / 100 * 0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch (e) {
      // Audio context might be blocked by user activation rules
      console.warn("Audio blocked or failed: ", e);
    }
  };

  const playCompletionChime = () => {
    // Elegant arpeggio chime on success!
    playBell(523.25, 0.35); // C5
    setTimeout(() => playBell(659.25, 0.35), 180); // E5
    setTimeout(() => playBell(783.99, 0.45), 350); // G5
    setTimeout(() => playBell(1046.50, 0.65), 520); // C6
  };

  // Synthesize dynamic atmospheric studying sound loops (Lofi drone or Cyber space wind)
  const startAmbientSynth = () => {
    try {
      stopAmbientSynth();
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (ambientSound === "cyber") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(55, ctx.currentTime); // Low baritone hum
        gain.gain.setValueAtTime(soundVolume / 100 * 0.015, ctx.currentTime);
      } else {
        // rain simulation styled white-noise oscillator filter
        osc.type = "triangle";
        osc.frequency.setValueAtTime(110, ctx.currentTime);
        gain.gain.setValueAtTime(soundVolume / 100 * 0.03, ctx.currentTime);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      oscillatorNodeRef.current = osc;
      gainNodeRef.current = gain;
    } catch (e) {
      console.warn("Ambient blocked: ", e);
    }
  };

  const stopAmbientSynth = () => {
    if (oscillatorNodeRef.current) {
      try {
        oscillatorNodeRef.current.stop();
      } catch (e) {}
      oscillatorNodeRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  const handleLogSubmit = () => {
    onAddPomodoroLog({
      duration: customMinutes,
      category,
      qualityScore,
    });
    setShowLogModal(false);
    playBell(659.25, 0.4); // feedback signal
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto py-4">
      {/* Dynamic Timer circular layout */}
      <div className="bg-[#0b0b10] border border-white/5 rounded-3xl p-6 md:p-8 text-center glass-panel relative overflow-hidden">
        {/* Background futuristic glow */}
        <div className={`absolute -inset-10 bg-indigo-500/5 duration-700 blur-[80px] ${isActive ? "opacity-100 scale-105" : "opacity-0"}`} />

        <div className="relative z-10 space-y-6">
          <div className="flex justify-center gap-2 mb-2">
            {[
              { label: "🧘 Standard Focus", id: "standard" },
              { label: "🚀 Deep Hour", id: "deep" },
              { label: "☕ Micro Coffee Break", id: "break" },
            ].map((bt) => (
              <button
                key={bt.id}
                onClick={() => handleSelectRoutineType(bt.id as any)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors border cursor-pointer ${
                  (customMinutes === 25 && bt.id === "standard") ||
                  (customMinutes === 50 && bt.id === "deep") ||
                  (customMinutes === 5 && bt.id === "break")
                    ? "bg-indigo-600 border-indigo-400 text-white"
                    : "bg-white/2 border-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {bt.label}
              </button>
            ))}
          </div>

          {/* Time digits display */}
          <div className="py-8">
            <span className="font-display font-bold text-7xl md:text-8xl tracking-tight text-white select-none block">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
            <span className="text-xs font-mono text-indigo-400 block mt-2 tracking-widest uppercase">
              {sessionType === "focus" ? "Active Deep Focus Sprint" : "Recharging Brain State"}
            </span>
          </div>

          {/* Control Triggers */}
          <div className="flex justify-center items-center gap-4">
            <button
              onClick={resetTimer}
              className="w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 flex items-center justify-center transition-colors border border-white/10 cursor-pointer"
              title="Reset timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={toggleTimer}
              className="w-16 h-16 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center transition-all shadow-xl hover:shadow-indigo-600/30 cursor-pointer border border-indigo-400/30 scale-105"
            >
              {isActive ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-1" />}
            </button>

            {/* Sound setup toggle bar */}
            <div className="relative group">
              <button
                className="w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 flex items-center justify-center transition-colors border border-white/10 cursor-pointer"
                title="Ambient Sound Settings"
              >
                <Volume2 className="w-5 h-5" />
              </button>
              {/* Tooltip select panel */}
              <div className="absolute top-14 left-1/2 -translate-x-1/2 bg-[#12121c] border border-white/10 rounded-xl p-3 shadow-2xl w-40 z-20 space-y-2 hidden group-hover:block text-left">
                <span className="text-[10px] font-mono text-gray-500 block">AMBIENT TRACK:</span>
                <select
                  value={ambientSound}
                  onChange={(e) => setAmbientSound(e.target.value as any)}
                  className="w-full glass-input p-1.5 text-[11px]"
                >
                  <option value="none">✦ Dry Silence</option>
                  <option value="cyber">✦ Deep Space Hum</option>
                  <option value="rain">✦ Alpine Storm Wave</option>
                </select>
                <div className="space-y-1 pt-1.5">
                  <span className="text-[10px] font-mono text-gray-500 block">VOLUME: {soundVolume}%</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={soundVolume}
                    onChange={(e) => setSoundVolume(Number(e.target.value))}
                    className="w-full h-1 bg-white/10 accent-indigo-500 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Focus log complete modal popup */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b0b10] border border-indigo-500/30 rounded-2xl p-6 w-full max-w-sm glass-panel text-center relative overflow-hidden">
            {/* Particles animations */}
            <div className="absolute top-0 right-0 p-3 text-indigo-400">
              <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: "10s" }} />
            </div>

            <h3 className="text-lg font-bold font-display text-white mb-2">Excellent Focus Sprint!</h3>
            <p className="text-xs text-indigo-300 font-mono mb-4">✦ Unlocked +50 XP & +25 Focus Coins ✦</p>
            <p className="text-xs text-gray-400 mb-6">
              Rate your attention control state and pick a category parameter to save the Pomodoro log.
            </p>

            <div className="space-y-4 text-left">
              <div>
                <label className="block text-[11px] font-mono text-gray-500 mb-1.5 uppercase">Associated Syllabus Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full glass-input px-3 py-2 text-xs"
                >
                  <option value="Coding Interview Prep">Coding Interview Prep</option>
                  <option value="GATE CS">GATE CS / Exam Prep</option>
                  <option value="UPSC CSE">UPSC Civil Services</option>
                  <option value="College Semester Exam">College Semester Exams</option>
                  <option value="General Revision">General Revision Topic</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-500 mb-1.5 uppercase">Flow State attention rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setQualityScore(star)}
                      className="p-1 cursor-pointer transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-5 h-5 ${star <= qualityScore ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleLogSubmit}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-all shadow-lg hover:shadow-indigo-600/20 cursor-pointer mt-2"
              >
                Log Session & Claim Rewards
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Spaced neuro-scientific guide */}
      <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-4 flex gap-3 text-xs text-gray-400">
        <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0" />
        <p className="leading-relaxed">
          <strong>Aura Neuro-tip:</strong> Take 5-minute cold breaks. Walk around or drink water. Avoid checking social media notifications; this prevents attention residue and retains cognitive focus for the next block.
        </p>
      </div>
    </div>
  );
}
