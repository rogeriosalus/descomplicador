export type AppStage = 
  | 'INPUT_TASK' 
  | 'BREAKDOWN_STEPS' 
  | 'FOCUS_TIMER' 
  | 'ACTIVE_BREAK' 
  | 'ALL_DONE';

export interface TaskStep {
  id: number;
  text: string;
  isCompleted: boolean;
}

export interface TaskSession {
  mainTask: string;
  steps: TaskStep[];
  currentStepIndex: number;
  timerDurationSeconds: number; // default 15 * 60 = 900
  breakDurationSeconds: number; // default 3 * 60 = 180
  startedAt?: number;
}

export interface BreakChallenge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'corpo' | 'energia' | 'mente' | 'hidratacao';
  benefit: string;
}

export interface UserStats {
  totalXp: number;
  completedMissions: number;
  completedStepsCount: number;
  currentStreakDays: number;
  soundEnabled: boolean;
}
