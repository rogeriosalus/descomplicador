import React, { useState, useEffect } from 'react';
import { Sparkles, Dices, ArrowRight, BatteryCharging, Check, Play, Pause, RotateCcw } from 'lucide-react';
import { ACTIVE_BREAK_CHALLENGES } from '../data/breakChallenges';
import { BreakChallenge } from '../types';

interface ActiveBreakViewProps {
  currentStepIndex: number;
  totalSteps: number;
  completedStepText: string;
  durationSeconds: number; // 180 for 3 min
  onCompleteBreak: () => void;
  onPlayClick: () => void;
}

export const ActiveBreakView: React.FC<ActiveBreakViewProps> = ({
  currentStepIndex,
  totalSteps,
  completedStepText,
  durationSeconds = 180,
  onCompleteBreak,
  onPlayClick,
}) => {
  const [challengeIndex, setChallengeIndex] = useState<number>(() =>
    Math.floor(Math.random() * ACTIVE_BREAK_CHALLENGES.length)
  );
  const [timeLeft, setTimeLeft] = useState<number>(durationSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [isBreakDone, setIsBreakDone] = useState<boolean>(false);

  const currentChallenge: BreakChallenge = ACTIVE_BREAK_CHALLENGES[challengeIndex];

  // Timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval as NodeJS.Timeout);
            setIsBreakDone(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRerollChallenge = () => {
    onPlayClick();
    let nextIndex = Math.floor(Math.random() * ACTIVE_BREAK_CHALLENGES.length);
    if (nextIndex === challengeIndex) {
      nextIndex = (nextIndex + 1) % ACTIVE_BREAK_CHALLENGES.length;
    }
    setChallengeIndex(nextIndex);
  };

  const toggleTimer = () => {
    onPlayClick();
    setIsRunning((prev) => !prev);
  };

  const handleNextStep = () => {
    onPlayClick();
    onCompleteBreak();
  };

  const progressPercent = ((durationSeconds - timeLeft) / durationSeconds) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-4 sm:py-6 animate-fade-in">
      {/* Top Victory Pill */}
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-teal-500/20 uppercase tracking-wide">
          <BatteryCharging className="w-4 h-4" />
          <span>Passo {currentStepIndex + 1} Concluído! • Recarregando as Energias</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-teal-900 font-display mt-2">
          Hora da Pausa Ativa de 3 Minutos! 🔋✨
        </h2>
        <p className="text-teal-800/80 text-xs sm:text-sm font-medium mt-1">
          Levante da cadeira! Seu cérebro precisa de movimento para voltar 100% focado.
        </p>
      </div>

      {/* Dynamic Active Challenge Card in Mint/Teal */}
      <div className="bg-gradient-to-b from-teal-500 to-teal-600 rounded-3xl p-6 sm:p-7 text-white shadow-xl shadow-teal-600/30 relative overflow-hidden mb-5">
        {/* Decorative background circle */}
        <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-xl pointer-events-none" />

        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold text-teal-50">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
            <span>Desafio Ativo da Rodada</span>
          </div>

          <button
            id="reroll-challenge-btn"
            onClick={handleRerollChallenge}
            className="inline-flex items-center gap-1 px-3 py-1 bg-white/15 hover:bg-white/25 active:scale-95 rounded-full text-xs font-bold text-teal-50 transition-all cursor-pointer"
            title="Sortear outro desafio"
          >
            <Dices className="w-3.5 h-3.5" />
            <span>Sortear Outro</span>
          </button>
        </div>

        {/* Challenge Action */}
        <div className="flex items-center gap-4 my-2">
          <div className="text-4xl sm:text-5xl bg-white/20 p-3.5 rounded-2xl shrink-0 shadow-inner flex items-center justify-center">
            {currentChallenge.icon}
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black font-display leading-tight text-white">
              {currentChallenge.title}
            </h3>
            <p className="text-sm sm:text-base text-teal-50 font-semibold mt-1 leading-snug">
              {currentChallenge.description}
            </p>
          </div>
        </div>

        {/* Benefit Tag */}
        <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-teal-100 font-medium">
          <span className="flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-teal-200" />
            <span>{currentChallenge.benefit}</span>
          </span>
          <span className="font-bold text-amber-200">+50 XP na volta!</span>
        </div>
      </div>

      {/* 3-Minute Rest Countdown Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-teal-200/80 shadow-lg shadow-teal-900/5 text-center flex flex-col items-center">
        <span className="text-xs font-bold uppercase tracking-widest text-teal-600 mb-1">
          Tempo de Descanso Restante
        </span>

        <div className="text-5xl sm:text-6xl font-black text-slate-800 font-display tabular-nums tracking-tight my-1">
          {formatTime(timeLeft)}
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-sm h-3 bg-teal-100 rounded-full overflow-hidden my-3">
          <div
            className="h-full bg-teal-500 rounded-full transition-all duration-1000"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center gap-2 mb-4">
          <button
            id="toggle-break-timer-btn"
            onClick={toggleTimer}
            className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'Pausar Timer' : 'Continuar Timer'}</span>
          </button>
        </div>

        {/* Action button to proceed */}
        <button
          id="continue-to-next-step-btn"
          onClick={handleNextStep}
          className={`w-full py-4 px-6 rounded-2xl font-black text-base sm:text-lg flex items-center justify-center gap-3 transition-all duration-200 shadow-xl cursor-pointer ${
            isBreakDone
              ? 'bg-teal-500 hover:bg-teal-600 text-white shadow-teal-500/30 scale-102 animate-pulse-gentle'
              : 'bg-[#FF7D6E] hover:bg-[#F26B5C] text-white shadow-[#FF7D6E]/30'
          }`}
        >
          <span>
            {currentStepIndex + 1 >= totalSteps
              ? 'Finalizar Missão e Ver Recompensas 🏆'
              : `Ir para o Passo ${currentStepIndex + 2} de ${totalSteps} 🚀`}
          </span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {!isBreakDone && (
          <p className="text-[11px] text-slate-400 font-medium mt-2">
            Pode clicar no botão acima a qualquer momento se já concluiu o desafio ativo!
          </p>
        )}
      </div>
    </div>
  );
};
