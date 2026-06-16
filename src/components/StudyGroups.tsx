import React, { useState } from "react";
import { StudyGroup, GroupMessage } from "../types";
import { Users, Send, Play, Sparkles, MessageCircle, HelpCircle, Lock } from "lucide-react";

interface StudyGroupsProps {
  groups: StudyGroup[];
  onSendMessage: (groupId: string, message: Omit<GroupMessage, "id" | "timestamp">) => void;
}

export default function StudyGroups({ groups, onSendMessage }: StudyGroupsProps) {
  const [selectedGroupId, setSelectedGroupId] = useState(groups[0]?.id || "g1");
  const [chatInput, setChatInput] = useState("");
  const [syncedTimerMessage, setSyncedTimerMessage] = useState("");

  const activeGroup = groups.find((g) => g.id === selectedGroupId) || groups[0];

  const handleSendMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    onSendMessage(selectedGroupId, {
      user: "Me (Divya)",
      text: chatInput,
    });
    setChatInput("");

    // Simulate standard classmate response back after 1.5 seconds to build immersion!
    setTimeout(() => {
      const answersList = [
        "That makes total sense! Added that to my master review sheet.",
        "Wait, is that trick legal in strict UPSC / GATE standards? Let me check.",
        "Good find! Logging another 25m Pomodoro now. Let's crunch this.",
        "Agreed. Let's discuss this tomorrow with the AI voice coach module.",
      ];
      const randomAns = answersList[Math.floor(Math.random() * answersList.length)];
      onSendMessage(selectedGroupId, {
        user: activeGroup.id === "g1" ? "AlexCoder" : "Amit_GATE",
        text: randomAns,
      });
    }, 1500);
  };

  const handleSyncTimer = () => {
    setSyncedTimerMessage("SQUAD POMODORO INITIATED! 25-minute study synchronized with all room peers.");
    setTimeout(() => setSyncedTimerMessage(""), 5000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch min-h-[500px]">
      {/* Left panel: list of online rooms */}
      <div className="md:col-span-4 bg-[#0b0b10] border border-white/5 rounded-3xl p-5 glass-panel space-y-4">
        <div className="flex gap-2 items-center">
          <Users className="w-5 h-5 text-indigo-400" />
          <h3 className="text-sm font-semibold font-display text-white">Virtual Squad Co-Work</h3>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed">
          Co-work and chat in real-time with peers studying similar competitive exam branches.
        </p>

        <div className="space-y-3.5 pt-3">
          {groups.map((g) => (
            <button
              key={g.id}
              onClick={() => setSelectedGroupId(g.id)}
              className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer block ${
                selectedGroupId === g.id
                  ? "bg-indigo-500/10 border-indigo-500/40 text-white"
                  : "bg-white/2 border-white/5 text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-semibold">{g.name}</span>
                <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                  {g.roomCode}
                </span>
              </div>
              <p className="text-[10px] text-gray-500 font-mono mb-2">Subject cluster: {g.subject}</p>
              <div className="flex justify-between items-center text-[9px] font-mono">
                <span className="text-emerald-400">• {g.activeCount} online peers</span>
                {g.pomodoroState?.isRunning && (
                  <span className="text-indigo-400 animate-pulse font-bold">Group timer active</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right panel: Active Room chat */}
      <div className="md:col-span-8 bg-[#0b0b10] border border-white/5 rounded-3xl p-5 glass-panel flex flex-col justify-between">
        {/* Chat Header */}
        <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4">
          <div>
            <h3 className="text-sm font-bold text-white leading-tight">{activeGroup.name}</h3>
            <span className="text-[10px] text-gray-500 font-mono">Real-time mock accountability room</span>
          </div>

          <button
            onClick={handleSyncTimer}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-mono font-bold hover:shadow-indigo-600/20 shadow-md cursor-pointer border border-indigo-400/20"
          >
            <Play className="w-3 h-3 fill-white" />
            <span>Sync Squad Timer</span>
          </button>
        </div>

        {syncedTimerMessage && (
          <div className="bg-indigo-500/10 border border-indigo-500/25 rounded-xl p-3 text-[11px] text-indigo-300 font-mono text-center animate-fade-in mb-3">
            <Sparkles className="w-3.5 h-3.5 inline mr-1 text-yellow-300" />
            {syncedTimerMessage}
          </div>
        )}

        {/* Message timeline stream */}
        <div className="flex-1 overflow-y-auto space-y-4 max-h-[300px] text-xs font-sans pr-2 mb-4">
          {activeGroup.messages.map((m) => {
            const isMe = m.user.startsWith("Me");
            return (
              <div key={m.id} className={`flex gap-3 items-start ${isMe ? "flex-row-reverse text-right" : ""}`}>
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-bold border uppercase ${
                    isMe ? "bg-white/5 border-white/10 text-gray-300" : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                  }`}
                >
                  {m.user.substring(0, 2)}
                </div>
                <div>
                  <div className={`text-[10px] text-gray-500 font-mono mb-1 ${isMe ? "text-right" : "text-left"}`}>
                    {m.user} &bull; {m.timestamp}
                  </div>
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl max-w-sm leading-relaxed text-left ${
                      isMe ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white/3 text-gray-200 rounded-tl-none border border-white/5"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Chat input form */}
        <form onSubmit={handleSendMessageSubmit} className="bg-white/2 border border-white/5 rounded-2xl p-1.5 flex gap-2 items-center">
          <input
            type="text"
            placeholder={`Type key concepts to sync with ${activeGroup.name}...`}
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none focus:ring-0 px-3 py-2"
          />
          <button
            type="submit"
            className="p-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
