import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Award, Sparkles, CheckCircle2, RotateCcw, Flame, Star } from 'lucide-react';
import { TaskStep } from '../types';

interface CelebrationViewProps {
  mainTask: string;
  steps: TaskStep[];
  totalXpEarned: number;
  onStartNewMission: () => void;
  onPlayClick: () => void;
}

export const CelebrationView: React.FC<CelebrationViewProps> = ({
  mainTask,
  steps,
  totalXpEarned,
  onStartNewMission,
  onPlayClick,
}) => {
  useEffect(() => {
    // Fire confetti cannon
    const count = 200;
    const defaults = {
      origin: { y: 0.65 },
      colors: ['#FF7D6E', '#14B8A6', '#2DD4BF', '#FBBF24', '#38BDF8'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-6 sm:py-8 animate-fade-in text-center">
      {/* Victory Card in Mint/Teal */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl shadow-teal-900/10 border-2 border-teal-200 relative overflow-hidden">
        {/* Top Glow */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-3xl bg-gradient-to-tr from-teal-400 to-teal-600 text-white flex items-center justify-center shadow-xl shadow-teal-500/30 text-5xl mb-4 animate-bounce">
          🏆
        </div>

        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 font-extrabold text-xs sm:text-sm uppercase tracking-wide mb-2">
          <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span>Missão 100% Cumprida!</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-slate-800 font-display tracking-tight mb-1">
          Você detonou o dever de casa!
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-semibold mb-6">
          "{mainTask}"
        </p>

        {/* Gamified Rewards Badges Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-center">
            <div className="flex items-center justify-center gap-1 text-amber-600 font-extrabold text-xl sm:text-2xl font-display">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <span>+{totalXpEarned} XP</span>
            </div>
            <span className="text-xs text-amber-800/80 font-bold block mt-0.5">
              Experiência Conquistada
            </span>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-3.5 text-center">
            <div className="flex items-center justify-center gap-1 text-orange-600 font-extrabold text-xl sm:text-2xl font-display">
              <Flame className="w-5 h-5 fill-orange-500 text-orange-500" />
              <span>3 / 3 Passos</span>
            </div>
            <span className="text-xs text-orange-800/80 font-bold block mt-0.5">
              Sem Procrastinação!
            </span>
          </div>
        </div>

        {/* 3 Steps Recap Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left mb-6 space-y-2.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Resumo dos 3 passos concluídos:
          </span>
          {steps.map((step, idx) => (
            <div key={step.id} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
              <span className="line-through text-slate-500">{step.text}</span>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <button
          id="new-mission-btn"
          onClick={() => {
            onPlayClick();
            onStartNewMission();
          }}
          className="w-full py-4 px-6 rounded-2xl font-extrabold text-base sm:text-lg bg-teal-500 hover:bg-teal-600 active:scale-[0.99] text-white shadow-xl shadow-teal-500/30 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Descomplicar Outra Tarefa 🚀</span>
        </button>
      </div>
    </div>
  );
};
