export interface Task {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  duration: number; // in mins
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  xpValue: number;
}

export interface Goal {
  id: string;
  title: string;
  subject: string;
  targetMins: number;
  completedMins: number;
  deadline: string;
}

export interface PomodoroLog {
  id: string;
  duration: number; // mins focused
  category: string;
  date: string;
  qualityScore: number; // Focus scale 1-5
}

export interface CodingProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string; // e.g. "Arrays", "Graphs", "DP"
  completed: boolean;
  notes?: string;
  dateCompleted?: string;
}

export interface UserStats {
  level: number;
  xp: number;
  xpToNextLevel: number;
  focusCoins: number;
  streak: number;
  lastActiveDate?: string;
  totalFocusMins: number;
  achievements: string[]; // ids of unlocked achievements
}

export interface StudyGroup {
  id: string;
  name: string;
  subject: string;
  activeCount: number;
  roomCode: string;
  messages: GroupMessage[];
  pomodoroState?: {
    isRunning: boolean;
    durationLeft: number; // seconds
    type: 'focus' | 'break';
  };
}

export interface GroupMessage {
  id: string;
  user: string;
  text: string;
  timestamp: string;
}

export interface AppState {
  tasks: Task[];
  goals: Goal[];
  pomodoroLogs: PomodoroLog[];
  codingProblems: CodingProblem[];
  stats: UserStats;
  studyGroups: StudyGroup[];
}
