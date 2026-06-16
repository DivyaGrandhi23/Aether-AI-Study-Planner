import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "data", "db.json");

// Ensure data folder exists
if (!fs.existsSync(path.dirname(DB_FILE))) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
}

// Initial default state (seeding for rich UX)
const getInitialState = () => {
  const now = new Date();
  const getPastDateString = (daysAgo: number) => {
    const d = new Date();
    d.setDate(now.getDate() - daysAgo);
    return d.toISOString().split("T")[0];
  };

  return {
    tasks: [
      {
        id: "task-1",
        title: "Master DP: LIS & Knapsack variants",
        subject: "Coding Interview Prep",
        dueDate: getPastDateString(-1),
        duration: 90,
        priority: "high",
        completed: false,
        xpValue: 120,
      },
      {
        id: "task-2",
        title: "UPSC Polity: Laxmikanth Chapters 6-10",
        subject: "UPSC CSE",
        dueDate: getPastDateString(-2),
        duration: 120,
        priority: "medium",
        completed: false,
        xpValue: 150,
      },
      {
        id: "task-3",
        title: "Solve GATE PYQs: Operating Systems Semaphores",
        subject: "GATE CS",
        dueDate: getPastDateString(0),
        duration: 60,
        priority: "high",
        completed: true,
        xpValue: 80,
      },
      {
        id: "task-4",
        title: "Database System Indexing & B-Trees",
        subject: "College Semester Exam",
        dueDate: getPastDateString(-3),
        duration: 45,
        priority: "low",
        completed: true,
        xpValue: 50,
      },
    ],
    goals: [
      {
        id: "goal-1",
        title: "Crack DSA Round",
        subject: "Coding Interview Prep",
        targetMins: 600,
        completedMins: 450,
        deadline: getPastDateString(-10),
      },
      {
        id: "goal-2",
        title: "Syllabus Milestone #1",
        subject: "GATE CS",
        targetMins: 1200,
        completedMins: 640,
        deadline: getPastDateString(-30),
      },
    ],
    pomodoroLogs: [
      { id: "p1", duration: 25, category: "Coding Interview Prep", date: getPastDateString(0), qualityScore: 5 },
      { id: "p2", duration: 50, category: "Coding Interview Prep", date: getPastDateString(0), qualityScore: 4 },
      { id: "p3", duration: 25, category: "GATE CS", date: getPastDateString(1), qualityScore: 3 },
      { id: "p4", duration: 50, category: "UPSC CSE", date: getPastDateString(2), qualityScore: 5 },
      { id: "p5", duration: 25, category: "Coding Interview Prep", date: getPastDateString(2), qualityScore: 4 },
      { id: "p6", duration: 50, category: "College Semester Exam", date: getPastDateString(3), qualityScore: 5 },
      { id: "p7", duration: 25, category: "GATE CS", date: getPastDateString(5), qualityScore: 2 },
      { id: "p8", duration: 50, category: "UPSC CSE", date: getPastDateString(6), qualityScore: 4 },
      { id: "p9", duration: 50, category: "Coding Interview Prep", date: getPastDateString(8), qualityScore: 5 },
      { id: "p10", duration: 25, category: "College Semester Exam", date: getPastDateString(10), qualityScore: 5 },
    ],
    codingProblems: [
      { id: "c1", title: "Two Sum", difficulty: "Easy", category: "Arrays", completed: true, notes: "Used hash map for O(n)" },
      { id: "c2", title: "Reverse Linked List", difficulty: "Easy", category: "Linked Lists", completed: true, notes: "Iterative is simple, recursive uses call stack space" },
      { id: "c3", title: "Longest Substring Without Repeating Chars", difficulty: "Medium", category: "Sliding Window", completed: false },
      { id: "c4", title: "Edit Distance", difficulty: "Hard", category: "Dynamic Programming", completed: false },
      { id: "c5", title: "Merge Intervals", difficulty: "Medium", category: "Intervals", completed: true },
      { id: "c6", title: "Kth Largest Element in an Array", difficulty: "Medium", category: "Heap / Quickselect", completed: false },
    ],
    stats: {
      level: 4,
      xp: 1420,
      xpToNextLevel: 2000,
      focusCoins: 180,
      streak: 5,
      lastActiveDate: getPastDateString(0),
      totalFocusMins: 375,
      achievements: ["ach-streak-1", "ach-focus-100"],
    },
    studyGroups: [
      {
        id: "g1",
        name: "🚀 FAANG Placements 2026",
        subject: "Coding Interview Prep",
        activeCount: 12,
        roomCode: "FAANG-26",
        messages: [
          { id: "m1", user: "Rohan_S", text: "Has anyone solved Edit Distance optimal space trick?", timestamp: "10:15 AM" },
          { id: "m2", user: "Tanya_V", text: "Yes! You only need 2 rows instead of a full 2D matrix.", timestamp: "10:17 AM" },
          { id: "m3", user: "AlexCoder", text: "Starting a 50m Pomodoro in 3 minutes! Join in.", timestamp: "10:20 AM" },
        ],
        pomodoroState: { isRunning: true, durationLeft: 1200, type: "focus" },
      },
      {
        id: "g2",
        name: "📚 GATE aspirants CS",
        subject: "GATE CS",
        activeCount: 8,
        roomCode: "GATE-CS",
        messages: [
          { id: "m4", user: "Shreyas", text: "Are virtual memory questions common or cache mapping?", timestamp: "Yesterday" },
          { id: "m5", user: "Amit_GATE", text: "Both are super important. Cache mapping gets at least 2 marks.", timestamp: "Yesterday" },
        ],
        pomodoroState: { isRunning: false, durationLeft: 1500, type: "focus" },
      },
    ],
  };
};

// State Helper functions
const readState = (): any => {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading database file", err);
  }
  const defaultState = getInitialState();
  saveState(defaultState);
  return defaultState;
};

const saveState = (state: any) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving database file", err);
  }
};

// Initialize Gemini Client
let geminiClient: GoogleGenAI | null = null;
const getGeminiClient = (): GoogleGenAI => {
  if (!geminiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not defined. Falling back to mock models.");
    }
    // Initialize even if key is empty/placeholder (we will bypass or safety guard its usage)
    geminiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return geminiClient;
};

// --- API ROUTES ---

// GET current database state
app.get("/api/state", (req: Request, res: Response) => {
  const state = readState();
  res.json(state);
});

// POST update database state
app.post("/api/state", (req: Request, res: Response) => {
  const newState = req.body;
  if (!newState) {
    return res.status(400).json({ error: "Missing state body" });
  }
  saveState(newState);
  res.json({ success: true, state: newState });
});

// AI timetabler: generates personalized calendar scheduling
app.post("/api/gemini/timetable", async (req: Request, res: Response) => {
  const { examType, hoursPerDay, subjects, constraints } = req.body;
  
  const prompt = `Act as an expert Academic Coach. Create a highly structured study timetable for a student preparing for the ${examType} exam.
  They can dedicate ${hoursPerDay} hours per day.
  Key subjects: ${Array.isArray(subjects) ? subjects.join(", ") : subjects}.
  Constraints/Notes: ${constraints || "None"}.
  
  Generate a week-by-week study timetable. Include focus blocks, spaced intervals, practice exams, and gamified daily goals.
  Return the output in clean markdown format.`;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined");
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("Gemini timetabler failed: ", err.message);
    // Fallback: Elegant simulated study timetable
    const simulatedTimetable = `### 📅 AI Study Roadmap: ${examType || "Placement Core"}
    *Configured with ${hoursPerDay || 4} Daily Focus Hours*

    #### **Phase 1: Foundations & High-Yield Subjects**
    * **Monday & Tuesday**: Deep focus on **${subjects?.[0] || "Core DSA & Algorithms"}**
      - *Session Block (2h)*: Core Lecture notes + active recall.
      - *Sprints (1h)*: Spaced practice problems.
    * **Wednesday & Thursday**: Focus on **${subjects?.[1] || "System Design & Operating Systems"}**
      - *Session Block (2h)*: PYQs & Topic breakdown.
    * **Friday**: Weakness remediation & Revision. 
      - Use Aether Study *Spaced Repetition System* for high error topics.

    #### **Phase 2: Mock Practice & Spaced Sprints**
    * **Saturday**: Complete simulated practice drills ($70\%$ exam time limit).
    * **Sunday**: Recovery & Weekly Report Card audit. Use the AI Voice Coach to discuss bottleneck concepts.

    *🔥 Tip: Since you have set ${hoursPerDay || 4} hours, take a 5-minute break after every 25-minute Pomodoro block to avoid mental fatigue.*`;

    res.json({ result: simulatedTimetable, fallback: true });
  }
});

// AI voice / conversational coach assistant
app.post("/api/gemini/voice-coach", async (req: Request, res: Response) => {
  const { userMessage, chatHistory } = req.body;
  const systemPrompt = `You are "Aether Coach", an advanced, friendly, high-energy, Gen-Z styled AI Study Coach. 
  You incorporate principles of top athletic coaches, neuroscientists (e.g., Huberman protocols), and motivational experts.
  Your tone is supportive, witty, tech-literate, futuristic, and highly direct but empathetic.
  Keep responses concise (under 120 words), direct, and highly actionable. Give exact advice to overcome frustration, focus drift, or exam pressure.`;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined");
    }

    const ai = getGeminiClient();
    const contents: any[] = [];
    
    // Feed chat history if available
    if (Array.isArray(chatHistory)) {
      chatHistory.forEach(msg => {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }
    
    contents.push({ role: "user", parts: [{ text: userMessage }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
      }
    });

    res.json({ response: response.text });
  } catch (err: any) {
    console.error("Gemini voice coach failed: ", err.message);
    const simulatedAnswers = [
      "Let's focus up! You are 1 Pomodoro session away from making real progress. Fire up that timer now and put your phone in another room! 🚀",
      "Burnout is real, friend. If you missed a goal, don't worry. Launch the One-Click Recovery Plan on your dashboard to balance the load.",
      "A 5-day study streak is serious! Double down on active retrieval today. Review your weakest DSA topics. You got this, let's win!",
      "Consistency beats cramming 100% of the time. Let's do 25 minutes of deep focus right now. Ready when you are."
    ];
    const responseText = simulatedAnswers[Math.floor(Math.random() * simulatedAnswers.length)];
    res.json({ response: responseText, fallback: true });
  }
});

// AI One-Click Recovery Planner: Reschedules missed study load dynamically
app.post("/api/gemini/recovery", async (req: Request, res: Response) => {
  const { missedTasks, currentLoad } = req.body;
  
  const prompt = `Act as an academic planner expert. Recommend a study state recovery plan to redistribute missed workload.
  Missed tasks to reschedule: ${JSON.stringify(missedTasks)}.
  Current pending workload: ${JSON.stringify(currentLoad).slice(0, 400)}.
  
  Suggest a step-by-step strategy for:
  1. Priority triage (what to drop/what to tackle first).
  2. Spaced revision re-balancing (how to split elements across the next 3 days).
  3. Actionable motivation tip.
  
  Make it highly structured and compact. Return in markdown outline format.`;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined");
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("Gemini recovery planner failed: ", err.message);
    const simulatedPlan = `### ⚡ AI Recovery Strategy: Fast Track
    *We detected ${missedTasks?.length || 2} missed task blocks. Let's re-optimize without overloading you.*

    #### **1. Priority Triage**
    * **First Priority**: Tackle **${missedTasks?.[0]?.title || "DSA recursion variants"}** immediately. It carries the highest conceptual weight.
    * **Back Burner**: Delegate non-immediate readings to tomorrow's buffer pocket.

    #### **2. Micro-Session Balancing**
    * **Tomorrow**: Insert a **30-minute high-intensity revision capsule** alongside your regular schedule.
    * **Day After**: Utilize a **50/10 Focus Sprint** to catch up on assignments.

    #### **3. Neuro-Tip**
    * Lower the activation barrier: Just sit down and open the IDE or book for *exactly* 5 minutes. The inertia is always the hardest part!`;

    res.json({ result: simulatedPlan, fallback: true });
  }
});

// ATS Resume Checker & DSA Mock interview questions
app.post("/api/gemini/resume-check", async (req: Request, res: Response) => {
  const { resumeText, targetRole } = req.body;
  
  const prompt = `Perform an ATS Audit and interview preparation breakdown for:
  Target Career/Role: ${targetRole || "Software Engineering Intern / SDE-1"}
  Resume Text Extract: ${resumeText}
  
  Provide:
  1. ATS Match Score (0 - 100) and why.
  2. Top 3 critical keywords missing that are essential for ATS parsers for this role.
  3. Formatted list of 3 mock technical interview questions tailored EXACTLY to their background and target role.
  
  Ensure it is return in clean markdown format.`;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined");
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("Gemini resume checker failed: ", err.message);
    const simulatedAudit = `### 📁 ATS Diagnostic Report: SDE-1 Placement
    *Analyzed Resume Context against target role: **${targetRole || "Backend Intern"}***

    #### **📊 ATS Match rating: 78 / 100**
    *Your experience with projects shows solid technical execution, but standard industry buzzwords and formatting metrics are lacking.*

    #### **🔑 Critical Missing Keywords:**
    1. **System Design (Scalability & Caching)**
    2. **Multi-threaded Node.js / Concurrency**
    3. **Database Index Tuning (PostgreSQL/SQL)**

    #### **🎯 Targeted Technical Drill (3 Mock Questions for Placements):**
    1. *"How would you optimize the DB write performance when multiple group students log a Pomodoro simultaneously in Aether Study?"*
    2. *"Your resume lists REST API design. What are the key differences between standard REST and GraphQL when syncing dense study heatmaps?"*
    3. *"Explain the runtime space complexity of your Sliding Window problem solutions."*`;

    res.json({ result: simulatedAudit, fallback: true });
  }
});

// Predict exam readiness & study time index
app.post("/api/gemini/predict-time", async (req: Request, res: Response) => {
  const { examName, targetScore, pastScore, prepRatio } = req.body;
  
  const prompt = `Act as an advanced academic performance analyst. Predict exam readiness.
  Exam Name: ${examName}
  Target Score: ${targetScore}
  Past Baseline Score: ${pastScore || "N/A"}
  Preparation Percentage complete: ${prepRatio}%
  
  Structure your output in markdown with:
  - **Readiness Score** ($%$)
  - **Required study minutes estimation** to reach target
  - **Weekly Burnout Index** (Low, Moderate, Critical) based on their ratio
  - **Best action recommendations** for cognitive mastery.`;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined");
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("Gemini predict exam tracker failed: ", err.message);
    const simulatedPrediction = `### 📊 AI Predictive Readiness Appraisal
    *Exam Domain: **${examName || "Competitive placement drills"}***

    * **Estimated Readiness Score**: **${prepRatio || "65"}%**
    * **Workload Forecast to Target**: **~${Math.round((100 - (prepRatio || 65)) * 12)} additional hours**
    * **Burnout Risk Index**: **Moderate** (Stable, with active recovery pockets)

    #### **🎯 Recommended Strategy Points:**
    1. **Active Retrieval Sprints**: Stop reviewing slide notes passively. Direct your remaining time towards solved PYQs.
    2. **Optimal Focus Windows**: Allocate your most challenging topics (like Dynamic Programming or Polity details) during your peak mental slot (e.g., 9:00 AM - 11:30 AM).`;

    res.json({ result: simulatedPrediction, fallback: true });
  }
});

// --- ENABLING VITE DEV MIDDLEWARE OR PRODUCTION STATIC SERVING ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 AetherStudy Server running on http://localhost:${PORT}`);
  });
}

startServer();
