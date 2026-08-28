import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, CheckCircle, RotateCcw, Shield, Sparkles, Plus, Minus, ArrowRight } from 'lucide-react';
import { TaskStep } from '../types';

interface FocusTimerViewProps {
  currentStep: TaskStep;
  currentStepIndex: number;
  totalSteps: number;
  mainTask: string;
  durationSeconds: number; // 900 for 15 min
  onTimerZero: () => void;
  onCompleteStepEarly: () => void;
  onPlayClick: () => void;
}

const MOTIVATIONAL_CHEERS = [
  'Você é mais forte do que qualquer distração! 💪',
  'Passo a passo, o dever de casa já era! 🚀',
  'Cérebro a 1000 por hora! Continue firme! 🧠⚡',
  'Só 15 minutinhos e logo vem uma pausa super divertida! ✨',
  'Cada segundo focado vale ouro! 🏆',
  'Respira fundo e vai no seu ritmo! 🎯',
];

export const FocusTimerView: React.FC<FocusTimerViewProps> = ({
  currentStep,
  currentStepIndex,
  totalSteps,
  mainTask,
  durationSeconds = 900,
  onTimerZero,
  onCompleteStepEarly,
  onPlayClick,
}) => {
  const [timeLeft, setTimeLeft] = useState<number>(durationSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [cheerIndex, setCheerIndex] = useState<number>(0);

  // Sync timeLeft if durationSeconds prop changes
  useEffect(() => {
    setTimeLeft(durationSeconds);
    setIsRunning(true);
  }, [currentStepIndex, durationSeconds]);

  // Timer interval countdown
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval as NodeJS.Timeout);
            onTimerZero();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, onTimerZero]);

  // Cycle cheers every 25 seconds
  useEffect(() => {
    const cheerInterval = setInterval(() => {
      setCheerIndex((prev) => (prev + 1) % MOTIVATIONAL_CHEERS.length);
    }, 25000);
    return () => clearInterval(cheerInterval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = useMemo(() => {
    const total = durationSeconds || 900;
    return ((total - timeLeft) / total) * 100;
  }, [timeLeft, durationSeconds]);

  const toggleRunning = () => {
    onPlayClick();
    setIsRunning((prev) => !prev);
  };

  const handleResetTimer = () => {
    onPlayClick();
    setTimeLeft(durationSeconds);
    setIsRunning(false);
  };

  const handleAddMinute = (mins: number) => {
    onPlayClick();
    setTimeLeft((prev) => Math.max(60, prev + mins * 60));
  };

  // SVG Circular progress radius
  const radius = 120;
  const strokeWidth = 14;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-4 sm:py-6 animate-fade-in flex flex-col items-center">
      {/* Distraction-Free Header: Current Step Tag */}
      <div className="w-full text-center mb-4 sm:mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF7D6E]/15 border border-[#FF7D6E]/30 text-[#E65645] font-extrabold text-xs sm:text-sm shadow-xs uppercase tracking-wide mb-2">
          <Sparkles className="w-4 h-4 text-[#FF7D6E]" />
          <span>Passo {currentStepIndex + 1} de {totalSteps}</span>
        </div>

        {/* The single highlighted step - Clean, Big, Zero Distraction */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-display leading-tight max-w-lg mx-auto px-2">
          {currentStep.text}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium truncate max-w-md mx-auto">
          Missão: {mainTask}
        </p>
      </div>

      {/* Main Circular Pomodoro Timer in Coral #FF7D6E */}
      <div className="relative my-2 sm:my-4 flex items-center justify-center">
        {/* Outer ambient glow */}
        <div className={`absolute inset-0 rounded-full blur-2xl transition-opacity duration-700 pointer-events-none ${
          isRunning ? 'bg-[#FF7D6E]/20 opacity-100 scale-105' : 'bg-slate-200/40 opacity-40'
        }`} />

        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          {/* SVG Progress Circle */}
          <svg
            className="w-full h-full transform -rotate-90"
            viewBox="0 0 240 240"
          >
            {/* Background ring */}
            <circle
              cx="120"
              cy="120"
              r={normalizedRadius}
              fill="transparent"
              stroke="#FEE2E2"
              strokeWidth={strokeWidth}
            />
            {/* Animated progress ring in Coral #FF7D6E */}
            <circle
              cx="120"
              cy="120"
              r={normalizedRadius}
              fill="transparent"
              stroke="#FF7D6E"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference + ' ' + circumference}
              style={{
                strokeDashoffset,
                transition: 'stroke-dashoffset 0.8s ease-in-out',
                strokeLinecap: 'round',
              }}
            />
          </svg>

          {/* Inner Content: Big MM:SS */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center select-none">
            <span
              id="countdown-display"
              className="text-5xl sm:text-6xl font-black font-display tracking-tight text-slate-800 tabular-nums drop-shadow-xs"
            >
              {formatTime(timeLeft)}
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E65645] mt-1 flex items-center gap-1">
              <span className={`inline-block w-2 h-2 rounded-full ${isRunning ? 'bg-[#FF7D6E] animate-ping' : 'bg-slate-400'}`} />
              {isRunning ? 'Modo Foco Ativo' : 'Em Pausa'}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Time Adjusters (subtle helper) */}
      <div className="flex items-center gap-2 mb-6">
        <button
          id="minus-time-btn"
          onClick={() => handleAddMinute(-1)}
          className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold flex items-center justify-center transition-colors"
          title="Menos 1 minuto"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="text-xs text-slate-400 font-semibold px-1">
          Ajustar tempo
        </span>
        <button
          id="plus-time-btn"
          onClick={() => handleAddMinute(1)}
          className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold flex items-center justify-center transition-colors"
          title="Mais 1 minuto"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Primary Action Controls */}
      <div className="w-full space-y-3">
        {/* Big Play / Pause button in Coral */}
        <div className="grid grid-cols-4 gap-3">
          <button
            id="toggle-timer-btn"
            onClick={toggleRunning}
            className={`col-span-3 py-4 px-6 rounded-2xl font-black text-lg sm:text-xl flex items-center justify-center gap-3 transition-all duration-200 shadow-xl cursor-pointer ${
              isRunning
                ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/30'
                : 'bg-[#FF7D6E] hover:bg-[#F26B5C] text-white shadow-[#FF7D6E]/30 animate-pulse-gentle'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-6 h-6 fill-current" />
                <span>Pausar Foco</span>
              </>
            ) : (
              <>
                <Play className="w-6 h-6 fill-current" />
                <span>Continuar Foco</span>
              </>
            )}
          </button>

          {/* Reset Timer Button */}
          <button
            id="reset-timer-btn"
            onClick={handleResetTimer}
            className="col-span-1 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors font-bold shadow-sm"
            title="Reiniciar timer para 15 minutos"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Finish Step Early Button (Gamified reward) */}
        <button
          id="complete-step-early-btn"
          onClick={() => {
            onPlayClick();
            onCompleteStepEarly();
          }}
          className="w-full py-3.5 px-5 bg-teal-50 hover:bg-teal-100 border-2 border-teal-300/80 active:scale-[0.99] text-teal-800 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-sm"
        >
          <CheckCircle className="w-5 h-5 text-teal-600" />
          <span>Já terminei este passo! (+100 XP)</span>
          <ArrowRight className="w-4 h-4 text-teal-600 ml-1" />
        </button>
      </div>

      {/* Motivational Cheer Badge */}
      <div className="mt-6 p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-xs max-w-md w-full text-center flex items-center justify-center gap-2">
        <span className="text-base">✨</span>
        <p className="text-xs sm:text-sm font-semibold text-slate-700 italic">
          {MOTIVATIONAL_CHEERS[cheerIndex]}
        </p>
      </div>

      {/* Shield notice */}
      <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
        <Shield className="w-3.5 h-3.5 text-slate-400" />
        <span>Modo Escudo: foque apenas neste passo por 15 minutos.</span>
      </div>
    </div>
  );
};
