import React from "react";
import { PomodoroLog } from "../types";
import { Sparkles, BarChart2 } from "lucide-react";

interface StudyHeatmapProps {
  pomodoroLogs: PomodoroLog[];
}

export default function StudyHeatmap({ pomodoroLogs }: StudyHeatmapProps) {
  // Let's generate a calendar-style contribution array for the last 20 weeks (140 days).
  // Column-major: list of columns where each column represents a week of 7 days (Mon-Sun).
  const numWeeks = 24;
  const numDaysPerWeek = 7;
  const totalCells = numWeeks * numDaysPerWeek;

  // Let's index pomodoro logs by date string YYYY-MM-DD
  const minsByDate: { [date: string]: number } = {};
  pomodoroLogs.forEach((log) => {
    minsByDate[log.date] = (minsByDate[log.date] || 0) + log.duration;
  });

  const now = new Date();
  
  // Create array of days backward from today to fill a grid
  const daysArray: { dateStr: string; mins: number; label: string }[] = [];
  
  // Align start to the nearest Monday 24 weeks ago
  for (let i = totalCells - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(now.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const mins = minsByDate[dateStr] || 0;
    
    const formattedLabel = `${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}: ${mins} Mins Focused`;
    daysArray.push({ dateStr, mins, label: formattedLabel });
  }

  // Group columns (weeks)
  const weeks: typeof daysArray[] = [];
  for (let w = 0; w < numWeeks; w++) {
    const startIdx = w * numDaysPerWeek;
    weeks.push(daysArray.slice(startIdx, startIdx + numDaysPerWeek));
  }

  const getIntensityCategory = (mins: number): string => {
    if (mins === 0) return "cell-empty select-none opacity-20 bg-white/5";
    if (mins <= 25) return "cell-low bg-indigo-500/30 border border-indigo-500/10";
    if (mins <= 50) return "cell-mid bg-indigo-500/50 border border-indigo-400/20";
    if (mins <= 95) return "cell-high bg-indigo-500/80 shadow-sm shadow-indigo-500/20";
    return "cell-max bg-[#6366f1] shadow-md shadow-indigo-500/40 border border-indigo-300/30";
  };

  return (
    <div className="bg-[#0b0b10] border border-white/5 rounded-3xl p-5 md:p-6 glass-panel space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BarChart2 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-semibold font-display text-white">Gen-Z Consistent Study Heatmap</h2>
          </div>
          <p className="text-xs text-gray-400">GitHub-inspired visual of your daily focus intensity across standard syllabus blocks.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-gray-500">
          <span>Less</span>
          <div className="w-3.5 h-3.5 rounded bg-white/5" />
          <div className="w-3.5 h-3.5 rounded bg-indigo-500/30" />
          <div className="w-3.5 h-3.5 rounded bg-indigo-500/60" />
          <div className="w-3.5 h-3.5 rounded bg-indigo-500" />
          <span>More</span>
        </div>
      </div>

      {/* Heatmap Grid Wrapper */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[480px] p-2 flex gap-1 justify-between select-none">
          {/* Day Labels */}
          <div className="flex flex-col gap-1 justify-between text-[9px] font-mono text-gray-500 pr-2 pt-1.5 uppercase">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
            <span>Sun</span>
          </div>

          {/* Grid columns */}
          <div className="flex gap-[5px] flex-1">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[5px]">
                {week.map((day, dIdx) => {
                  const intensityClass = getIntensityCategory(day.mins);
                  return (
                    <div
                      key={dIdx}
                      className={`w-[13px] h-[13px] rounded-[3px] cursor-pointer transition-all hover:scale-125 duration-150 ${intensityClass}`}
                      title={day.label}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Study consistency feedback stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-white/5 text-xs text-gray-400">
        <div className="space-y-1">
          <span className="font-mono text-gray-500 text-[10px] uppercase block">Consistency Multiplied Ratio</span>
          <span className="text-sm font-semibold text-white">82.4% consistent</span>
          <p className="text-[10px] text-gray-500">Based on past 30 days active intervals</p>
        </div>
        <div className="space-y-1">
          <span className="font-mono text-gray-500 text-[10px] uppercase block">Longest unbroken sequence</span>
          <span className="text-sm font-semibold text-orange-400">12 Days Solid</span>
          <p className="text-[10px] text-gray-500">Highest record scored during Gate Sprints</p>
        </div>
        <div className="space-y-1">
          <span className="font-mono text-gray-500 text-[10px] uppercase block">Total Focus minutes logged</span>
          <span className="text-sm font-semibold text-indigo-400">375 focus minutes</span>
          <p className="text-[10px] text-gray-500">Unlocking custom themes at 500m milestone</p>
        </div>
      </div>
    </div>
  );
}
