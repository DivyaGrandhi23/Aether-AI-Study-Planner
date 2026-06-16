import React, { useState } from "react";
import { Sparkles, RefreshCw, Layers, ThumbsUp, HelpCircle, Flame, Check, HelpCircle as HelpIcon } from "lucide-react";

export default function RevisionEngine() {
  const [activeDeck, setActiveDeck] = useState<"coding" | "gate" | "upsc">("coding");
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [streakCount, setStreakCount] = useState(3);
  const [revisionScore, setRevisionScore] = useState(250);

  // Flashcards datasets
  const decks = {
    coding: [
      {
        q: "What is the worst-case space and time complexity of Quicksort? How do we prevent it?",
        a: "Worst-case Time: O(n²) when the pivot always splits the array into 0 and n-1 elements. Worst-case Space: O(n) call stack. Prevent by using Randomized Pivot choice or Median-of-Three pivot, reducing expected time to O(n log n).",
        hint: "Happens when the input is sorted and the pivot is the largest element.",
      },
      {
        q: "What is a sliding window array technique and when should it be preferred?",
        a: "Used to solve problems over a contiguous subsegment of an array/string (e.g., finding the longest substring with unique chars). It avoids nested quadratic loops O(n²), dropping complexity to linear O(n).",
        hint: "Subarrays of contiguous arrays.",
      },
      {
        q: "Explain double hashing resolving collision strategies in Hash Maps.",
        a: "Double hashing resolves key collisions by checking positions index = (hash1(key) + i * hash2(key)) % size. It completely avoids primary and secondary clustering common in linear and quadratic probing.",
        hint: "Uses a secondary hash on iteration coefficients.",
      },
    ],
    gate: [
      {
        q: "What is the difference between counting and binary semaphores? Explain starvation safety.",
        a: "Counting Semaphores hold arbitrary integer counts (allowing multiple resource copies). Binary semaphores are limited to 0 and 1. Neither guarantees safety from starvation unless queued in strict FIFO order.",
        hint: "Mutual exclusion vs resource counters.",
      },
      {
        q: "Why are B/B+ Trees preferred over AVL Trees for database indexing structures?",
        a: "B+ trees are self-balancing search trees designed for page reads. They have highly dense branching factors (e.g. 100+ pointers per node), which minimizes disk I/O seek operations compared to deep binary AVL trees.",
        hint: "Disk blocks read optimization.",
      },
    ],
    upsc: [
      {
        q: "Under which Article can Fundamental Rights be suspended during National Emergency? What exceptions remain?",
        a: "Under Article 359, the President can suspend the right to move courts for enforcement of Fundamental Rights. Under Article 358, Article 19 is auto-suspended. Exception: Articles 21 (Life) and 20 (Conviction protection) can NEVER be suspended.",
        hint: "Consult 44th Amendment Act protocols.",
      },
      {
        q: "Differentiate between Money Bills and Financial Bills Type-1 under Article 110 & 117(1).",
        a: "Money Bills (Art 110) contain ONLY tax and spending provisions, certified by the Lok Sabha Speaker. Financial Bill Type-1 (Art 117-1) contains taxes alongside general rules. Both require President recommendation but Money Bills cannot be rejected by Rajya Sabha.",
        hint: "Rajya Sabha amendment constraints.",
      },
    ],
  };

  const activeCards = decks[activeDeck];
  const activeCard = activeCards[currentCardIdx] || activeCards[0];

  const handleConfidenceRating = (rating: "forgot" | "ok" | "mastered") => {
    // Spaced repetition interval updates
    let points = 20;
    if (rating === "mastered") {
      points = 100;
      setStreakCount(streakCount + 1);
    } else if (rating === "forgot") {
      points = -10;
      setStreakCount(0);
    } else {
      points = 40;
    }

    setRevisionScore(Math.max(0, revisionScore + points));
    setIsFlipped(false);
    
    // Slide to the next card with wrap around
    setTimeout(() => {
      setCurrentCardIdx((currentCardIdx + 1) % activeCards.length);
    }, 200);
  };

  const selectDeck = (deckId: "coding" | "gate" | "upsc") => {
    setActiveDeck(deckId);
    setCurrentCardIdx(0);
    setIsFlipped(false);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto py-2">
      {/* Subject deck selectors */}
      <div className="flex gap-2 justify-center">
        {[
          { id: "coding", label: "💻 SDE Interviews" },
          { id: "gate", label: "⚙️ GATE CSE" },
          { id: "upsc", label: "🏛️ UPSC Civil Civics" },
        ].map((dk) => (
          <button
            key={dk.id}
            onClick={() => selectDeck(dk.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-medium border cursor-pointer transition-all ${
              activeDeck === dk.id
                ? "bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/20"
                : "bg-white/2 border-white/5 text-gray-400 hover:text-white"
            }`}
          >
            {dk.label}
          </button>
        ))}
      </div>

      {/* Spaced repetition flashcard container */}
      <div className="relative h-80 w-full group perspective[1200px]">
        {/* Flashcard Body */}
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className={`relative w-full h-full rounded-3xl border border-white/10 transition-transform duration-500 transform-style-3d cursor-pointer ${
            isFlipped ? "rotate-y-180 bg-[#121222] border-indigo-500/30" : "bg-[#0b0b10]"
          } p-6 md:p-8 flex flex-col justify-between`}
        >
          {/* Card header */}
          <div className="flex justify-between items-center text-xs text-gray-500 font-mono">
            <span className="text-gray-500">
              CARD {currentCardIdx + 1} OF {activeCards.length}
            </span>
            <span className="text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-bold">
              {activeDeck}
            </span>
          </div>

          {/* Question / Answer inner view */}
          <div className="py-6 select-none">
            {!isFlipped ? (
              <div className="space-y-3">
                <p className="text-base font-display font-medium text-white leading-relaxed">
                  {activeCard.q}
                </p>
                <p className="text-xs text-gray-600 italic">
                  💡 Hint: {activeCard.hint}
                </p>
              </div>
            ) : (
              <div className="rotate-y-180 text-left">
                <p className="text-sm text-gray-300 leading-relaxed font-sans">
                  {activeCard.a}
                </p>
              </div>
            )}
          </div>

          {/* Card footer */}
          <div className="flex justify-center items-center text-[11px] text-indigo-400 font-mono font-medium animate-pulse">
            <RefreshCw className="w-3.5 h-3.5 mr-1" />
            <span>{!isFlipped ? "CLICK CARD TO REVEAL MEMORY BLOCK" : "CLICK CARD TO TOGGLE QUESTION"}</span>
          </div>
        </div>
      </div>

      {/* confidence rating panel */}
      {isFlipped && (
        <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-4 text-center space-y-3 relative z-10 animate-fade-in">
          <span className="text-[10px] font-mono text-gray-500 uppercase block">How well did you retrieve this concept?</span>
          <div className="grid grid-cols-3 gap-2.5">
            <button
              onClick={() => handleConfidenceRating("forgot")}
              className="py-2.5 rounded-lg bg-red-950/20 hover:bg-red-950/30 border border-red-500/20 hover:border-red-500/40 text-red-400 text-xs font-mono font-medium transition-all cursor-pointer"
            >
              Forgot completely (-10)
            </button>
            <button
              onClick={() => handleConfidenceRating("ok")}
              className="py-2.5 rounded-lg bg-yellow-950/20 hover:bg-yellow-950/30 border border-yellow-500/20 hover:border-yellow-500/40 text-yellow-400 text-xs font-mono font-medium transition-all cursor-pointer"
            >
              Partial Recall (+40)
            </button>
            <button
              onClick={() => handleConfidenceRating("mastered")}
              className="py-2.5 rounded-lg bg-emerald-950/20 hover:bg-emerald-950/30 border border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 text-xs font-mono font-medium transition-all cursor-pointer"
            >
              Instantly Mastered (+100)
            </button>
          </div>
        </div>
      )}

      {/* Engine score card */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-4 flex justify-between items-center glass-panel">
          <div>
            <span className="text-[10px] font-mono text-gray-500 uppercase">REVISION SCORE</span>
            <span className="text-lg font-bold font-display text-indigo-400 block">{revisionScore} Pts</span>
          </div>
          <Flame className="w-5 h-5 text-indigo-400" />
        </div>
        <div className="bg-[#0b0b10] border border-white/5 rounded-2xl p-4 flex justify-between items-center glass-panel">
          <div>
            <span className="text-[10px] font-mono text-gray-500 uppercase">ACTIVE STREAK</span>
            <span className="text-lg font-bold font-display text-orange-400 block">{streakCount} Mastered</span>
          </div>
          <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />
        </div>
      </div>
    </div>
  );
}
