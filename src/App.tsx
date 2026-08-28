/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppStage, TaskSession, TaskStep, UserStats } from './types';
import { HeaderNavbar } from './components/HeaderNavbar';
import { StepIndicator } from './components/StepIndicator';
import { TaskInputView } from './components/TaskInputView';
import { BreakdownView } from './components/BreakdownView';
import { FocusTimerView } from './components/FocusTimerView';
import { ActiveBreakView } from './components/ActiveBreakView';
import { CelebrationView } from './components/CelebrationView';
import {
  playPopSound,
  playStepCompleteSound,
  playTimerEndSound,
  playActiveBreakStartSound,
  playCelebrationFanfare,
} from './utils/audio';

const STORAGE_KEY_STATS = 'descomplicador_user_stats';
const STORAGE_KEY_SESSION = 'descomplicador_current_session';

const INITIAL_STATS: UserStats = {
  totalXp: 150,
  completedMissions: 0,
  completedStepsCount: 0,
  currentStreakDays: 1,
  soundEnabled: true,
};

export default function App() {
  // Stats
  const [stats, setStats] = useState<UserStats>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STATS);
      return saved ? { ...INITIAL_STATS, ...JSON.parse(saved) } : INITIAL_STATS;
    } catch {
      return INITIAL_STATS;
    }
  });

  // Stage & Session State
  const [stage, setStage] = useState<AppStage>('INPUT_TASK');
  const [session, setSession] = useState<TaskSession>({
    mainTask: '',
    steps: [
      { id: 1, text: '', isCompleted: false },
      { id: 2, text: '', isCompleted: false },
      { id: 3, text: '', isCompleted: false },
    ],
    currentStepIndex: 0,
    timerDurationSeconds: 15 * 60, // 15 min
    breakDurationSeconds: 3 * 60,  // 3 min
  });

  // Persist stats
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
    } catch (e) {
      console.debug('Storage error:', e);
    }
  }, [stats]);

  const toggleSound = () => {
    setStats((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const playClick = () => {
    playPopSound(stats.soundEnabled);
  };

  // Step 1: Submit Main Task
  const handleTaskSubmit = (taskTitle: string, suggestedSteps?: [string, string, string]) => {
    setSession((prev) => ({
      ...prev,
      mainTask: taskTitle,
      steps: [
        { id: 1, text: suggestedSteps ? suggestedSteps[0] : '', isCompleted: false },
        { id: 2, text: suggestedSteps ? suggestedSteps[1] : '', isCompleted: false },
        { id: 3, text: suggestedSteps ? suggestedSteps[2] : '', isCompleted: false },
      ],
      currentStepIndex: 0,
    }));
    setStage('BREAKDOWN_STEPS');
  };

  // Step 2: Start Execution from 3 Steps
  const handleStartExecution = (stepsText: string[]) => {
    setSession((prev) => ({
      ...prev,
      steps: stepsText.map((text, idx) => ({
        id: idx + 1,
        text,
        isCompleted: false,
      })),
      currentStepIndex: 0,
    }));
    setStage('FOCUS_TIMER');
  };

  // Step 3: Focus Timer Reaches Zero (or student finishes early)
  const handleTimerZeroOrStepFinished = () => {
    playTimerEndSound(stats.soundEnabled);
    setTimeout(() => {
      playActiveBreakStartSound(stats.soundEnabled);
    }, 400);

    // Award +100 XP for step
    setStats((prev) => ({
      ...prev,
      totalXp: prev.totalXp + 100,
      completedStepsCount: prev.completedStepsCount + 1,
    }));

    // Mark current step as completed
    setSession((prev) => {
      const updatedSteps = prev.steps.map((s, idx) =>
        idx === prev.currentStepIndex ? { ...s, isCompleted: true } : s
      );
      return {
        ...prev,
        steps: updatedSteps,
      };
    });

    setStage('ACTIVE_BREAK');
  };

  // Step 4: Active Break completes -> Go to next step or Celebrate
  const handleCompleteActiveBreak = () => {
    playStepCompleteSound(stats.soundEnabled);

    // Award +50 XP for completing break
    setStats((prev) => ({
      ...prev,
      totalXp: prev.totalXp + 50,
    }));

    if (session.currentStepIndex + 1 < session.steps.length) {
      // Advance to next step
      setSession((prev) => ({
        ...prev,
        currentStepIndex: prev.currentStepIndex + 1,
      }));
      setStage('FOCUS_TIMER');
    } else {
      // ALL 3 STEPS ARE COMPLETE!
      playCelebrationFanfare(stats.soundEnabled);
      setStats((prev) => ({
        ...prev,
        completedMissions: prev.completedMissions + 1,
        totalXp: prev.totalXp + 100, // bonus completion bonus
      }));
      setStage('ALL_DONE');
    }
  };

  // Reset current task to begin a fresh one
  const handleResetToNewTask = () => {
    setSession({
      mainTask: '',
      steps: [
        { id: 1, text: '', isCompleted: false },
        { id: 2, text: '', isCompleted: false },
        { id: 3, text: '', isCompleted: false },
      ],
      currentStepIndex: 0,
      timerDurationSeconds: 15 * 60,
      breakDurationSeconds: 3 * 60,
    });
    setStage('INPUT_TASK');
  };

  // Determine dynamic background styling based on active mode
  const isBreakOrCelebration = stage === 'ACTIVE_BREAK' || stage === 'ALL_DONE';
  const isFocusMode = stage === 'FOCUS_TIMER';

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-700 ${
        isBreakOrCelebration
          ? 'bg-gradient-to-b from-teal-50/80 via-emerald-50/40 to-teal-100/40 text-slate-800'
          : isFocusMode
          ? 'bg-gradient-to-b from-[#FFF5F2] via-white to-orange-50/40 text-slate-800'
          : 'bg-[#FFF9F6] text-slate-800'
      }`}
    >
      {/* Top Navigation & Status */}
      <HeaderNavbar
        stats={stats}
        onToggleSound={toggleSound}
        onResetTask={handleResetToNewTask}
        canReset={stage !== 'INPUT_TASK'}
      />

      {/* 3-Step Progress Indicator Bar (shown during Breakdown, Focus and Break) */}
      {(stage === 'BREAKDOWN_STEPS' || stage === 'FOCUS_TIMER' || stage === 'ACTIVE_BREAK') && (
        <div className="pt-3">
          <StepIndicator
            steps={session.steps}
            currentStepIndex={session.currentStepIndex}
            isBreakActive={stage === 'ACTIVE_BREAK'}
          />
        </div>
      )}

      {/* Main Screen Router */}
      <main className="flex-1 flex flex-col justify-center items-center py-4">
        {stage === 'INPUT_TASK' && (
          <TaskInputView
            initialValue={session.mainTask}
            onSubmitTask={handleTaskSubmit}
            onPlayClick={playClick}
          />
        )}

        {stage === 'BREAKDOWN_STEPS' && (
          <BreakdownView
            mainTask={session.mainTask}
            initialSteps={session.steps.map((s) => s.text)}
            onStartExecution={handleStartExecution}
            onBackToTaskInput={() => setStage('INPUT_TASK')}
            onPlayClick={playClick}
          />
        )}

        {stage === 'FOCUS_TIMER' && (
          <FocusTimerView
            currentStep={session.steps[session.currentStepIndex] || session.steps[0]}
            currentStepIndex={session.currentStepIndex}
            totalSteps={session.steps.length}
            mainTask={session.mainTask}
            durationSeconds={session.timerDurationSeconds}
            onTimerZero={handleTimerZeroOrStepFinished}
            onCompleteStepEarly={handleTimerZeroOrStepFinished}
            onPlayClick={playClick}
          />
        )}

        {stage === 'ACTIVE_BREAK' && (
          <ActiveBreakView
            currentStepIndex={session.currentStepIndex}
            totalSteps={session.steps.length}
            completedStepText={session.steps[session.currentStepIndex]?.text || ''}
            durationSeconds={session.breakDurationSeconds}
            onCompleteBreak={handleCompleteActiveBreak}
            onPlayClick={playClick}
          />
        )}

        {stage === 'ALL_DONE' && (
          <CelebrationView
            mainTask={session.mainTask}
            steps={session.steps}
            totalXpEarned={350}
            onStartNewMission={handleResetToNewTask}
            onPlayClick={playClick}
          />
        )}
      </main>

      {/* Subtle kid-friendly footer */}
      <footer className="w-full text-center py-3 text-[11px] text-slate-400 font-medium">
        <span>O Descomplicador de Tarefas • Foco descomplicado para o 6º ano</span>
      </footer>
    </div>
  );
}
