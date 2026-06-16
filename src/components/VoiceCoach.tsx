import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Send, Sparkles, Volume2, VolumeX, BookOpen, AlertTriangle } from "lucide-react";

export default function VoiceCoach() {
  const [messages, setMessages] = useState<any[]>([
    {
      id: "m0",
      role: "model",
      text: "Yo, I'm Aether Coach! Ready to hack your study schedule, unlock some active recall blocks, or blast through some deep work? Let me know where you're stuck.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  
  // Custom Speech Recognizer & Synthesis settings
  const [isListening, setIsListening] = useState(false);
  const [textToSpeechActive, setTextToSpeechActive] = useState(true);
  const [waveHeights, setWaveHeights] = useState<number[]>([15, 8, 24, 12, 18, 6, 20]);
  const waveIntervalRef = useRef<any>(null);

  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onstart = () => {
        setIsListening(true);
        startWaveDance();
      };

      rec.onresult = (e: any) => {
        const transcript = e.results[0][0].transcript;
        setInputValue(transcript);
        setIsListening(false);
        stopWaveDance();
      };

      rec.onerror = (err: any) => {
        console.error("Speech recognition error: ", err);
        setIsListening(false);
        stopWaveDance();
      };

      rec.onend = () => {
        setIsListening(false);
        stopWaveDance();
      };

      recognitionRef.current = rec;
    }

    return () => {
      stopWaveDance();
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const startWaveDance = () => {
    if (waveIntervalRef.current) clearInterval(waveIntervalRef.current);
    waveIntervalRef.current = setInterval(() => {
      setWaveHeights(Array.from({ length: 8 }, () => Math.floor(Math.random() * 32) + 4));
    }, 120);
  };

  const stopWaveDance = () => {
    if (waveIntervalRef.current) {
      clearInterval(waveIntervalRef.current);
      waveIntervalRef.current = null;
    }
    setWaveHeights([8, 8, 8, 8, 8, 8, 8, 8]);
  };

  // Speaks out coach text using window.speechSynthesis
  const speakText = (text: string) => {
    if (!textToSpeechActive || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel(); // stop previous speech
      const cleanText = text.replace(/[*#`_]/g, ""); // strip markdown styling
      const utterance = new SpeechSynthesisUtterance(cleanText);
      
      // Let's look for a cool English voice if possible
      const voices = window.speechSynthesis.getVoices();
      const optimalVoice = voices.find((v) => v.lang.startsWith("en") && v.name.includes("Google")) || voices[0];
      if (optimalVoice) {
        utterance.voice = optimalVoice;
      }
      
      utterance.pitch = 1.1; // Friendly higher pitch
      utterance.rate = 1.05; // Slightly faster for Gen-Z flow

      utterance.onstart = () => startWaveDance();
      utterance.onend = () => stopWaveDance();
      utterance.onerror = () => stopWaveDance();

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech synthesis failed: ", e);
    }
  };

  const handleSendMessage = async (msgText: string) => {
    if (!msgText.trim()) return;
    
    const userMsg = { id: `m-usr-${Date.now()}`, role: "user", text: msgText };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/voice-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: msgText,
          chatHistory: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json();
      const coachMsg = { id: `m-coa-${Date.now()}`, role: "model", text: data.response };
      setMessages((prev) => [...prev, coachMsg]);
      speakText(data.response);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceRecording = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not natively supported in your current browser sandboxing context. Please type your query inside the Chat Box!");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto py-2">
      {/* Visual Coach Talking Orb */}
      <div className="bg-[#0b0b10] border border-white/5 rounded-3xl p-6 text-center glass-panel relative overflow-hidden space-y-4">
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={() => setTextToSpeechActive(!textToSpeechActive)}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              textToSpeechActive ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400" : "bg-white/2 border-white/5 text-gray-500"
            }`}
            title={textToSpeechActive ? "Mute TTS responses" : "Enable TTS speech out loud"}
          >
            {textToSpeechActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-mono text-gray-500 tracking-wider uppercase block">Aether Voice Coach</span>
          <h2 className="text-sm font-semibold text-white">Active Neuro-Cognitive Advisor</h2>
        </div>

        {/* Oscillating Equalizer Visual Neon Wave */}
        <div className="h-16 flex items-center justify-center gap-1.5 py-4">
          {waveHeights.map((ht, idx) => (
            <div
              key={idx}
              className="w-1.5 rounded-full bg-gradient-to-t from-indigo-500 via-indigo-400 to-cyan-400 min-h-[4px] transition-all duration-100 ease-out"
              style={{ height: `${ht}px` }}
            />
          ))}
        </div>

        <div className="flex justify-center gap-2 flex-wrap">
          {[
            { prompt: "I feel burned out and frustrated", icon: "🥱" },
            { prompt: "Give me a motivation booster protocol", icon: "🔥" },
            { prompt: "Show me a study scheduling tip", icon: "📅" },
          ].map((quick, qIdx) => (
            <button
              key={qIdx}
              onClick={() => handleSendMessage(quick.prompt)}
              className="bg-white/3 hover:bg-white/5 border border-white/5 hover:border-indigo-500/30 text-gray-300 px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer text-left"
            >
              <span>{quick.icon}</span>
              <span>{quick.prompt}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Message dialogues timeline */}
      <div className="bg-[#0b0b10] border border-white/5 rounded-3xl p-4 md:p-6 glass-panel h-80 overflow-y-auto space-y-4 text-xs font-sans">
        {messages.map((m) => {
          const isUser = m.role === "user";
          return (
            <div key={m.id} className={`flex gap-3 items-start ${isUser ? "flex-row-reverse text-right" : ""}`}>
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border uppercase font-mono font-bold text-[9px] ${
                  isUser ? "bg-white/5 border-white/10 text-gray-300" : "bg-indigo-600/10 border-indigo-500/20 text-indigo-400"
                }`}
              >
                {isUser ? "ME" : "AE"}
              </div>
              <div
                className={`px-3.5 py-2.5 rounded-2xl max-w-[80%] leading-relaxed text-left ${
                  isUser ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white/4 text-gray-200 rounded-tl-none border border-white/5"
                }`}
              >
                {m.text}
              </div>
            </div>
          );
        })}
        {loading && (
          <div className="flex gap-3 items-start animate-pulse">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center text-[9px] font-bold font-mono">
              AE
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl max-w-[80%] bg-white/4 text-gray-400 leading-relaxed text-left">
              Thinking of some coaching tactics...
            </div>
          </div>
        )}
      </div>

      {/* Input controller bar */}
      <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-2.5 flex items-center gap-2.5 glass-panel">
        <button
          onClick={toggleVoiceRecording}
          className={`p-3 rounded-xl border transition-all cursor-pointer shrink-0 ${
            isListening ? "bg-red-500/20 border-red-500/30 text-red-400 animate-pulse scale-105" : "bg-white/3 border-white/5 text-gray-400 hover:text-white"
          }`}
          title={isListening ? "Listening... click to stop" : "Speak to Aether Coach"}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        <input
          type="text"
          placeholder={isListening ? "Listening... speak now..." : "Ask your coach anything..."}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
          className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none focus:ring-0 px-2"
          disabled={isListening}
        />

        <button
          onClick={() => handleSendMessage(inputValue)}
          className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
