import React from 'react';
import { Sparkles, Volume2, VolumeX, Flame, RotateCcw, ShieldCheck } from 'lucide-react';
import { UserStats } from '../types';

interface HeaderNavbarProps {
  stats: UserStats;
  onToggleSound: () => void;
  onResetTask?: () => void;
  canReset?: boolean;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  stats,
  onToggleSound,
  onResetTask,
  canReset = false,
}) => {
  return (
    <header className="w-full bg-white/90 backdrop-blur-md border-b border-slate-100 sticky top-0 z-30 px-4 sm:px-6 py-3 transition-all">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF7D6E] to-[#FF9E93] text-white flex items-center justify-center shadow-md shadow-[#FF7D6E]/20 font-bold text-xl">
            🎯
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-800 font-display leading-tight flex items-center gap-1.5">
              O Descomplicador
              <span className="hidden sm:inline-block text-[11px] px-2 py-0.5 bg-[#FF7D6E]/15 text-[#E65645] rounded-full font-semibold">
                Foco 6º Ano
              </span>
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">
              Divida em 3 • Foque 15 min • Pausa Ativa
            </p>
          </div>
        </div>

        {/* Gamified stats & toggles */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* XP Pill */}
          <div 
            id="user-xp-pill"
            className="flex items-center gap-1.5 bg-amber-50 border border-amber-200/80 px-2.5 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold text-amber-700 shadow-xs"
            title="Seus pontos de experiência"
          >
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>{stats.totalXp} XP</span>
          </div>

          {/* Streak */}
          <div 
            id="user-streak-pill"
            className="flex items-center gap-1 bg-orange-50 border border-orange-200/80 px-2.5 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold text-orange-600 shadow-xs"
            title="Sequência de dias com foco"
          >
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
            <span>{stats.currentStreakDays} {stats.currentStreakDays === 1 ? 'dia' : 'dias'}</span>
          </div>

          {/* Sound Toggle */}
          <button
            id="sound-toggle-btn"
            onClick={onToggleSound}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF7D6E]"
            aria-label={stats.soundEnabled ? 'Desativar som' : 'Ativar som'}
            title={stats.soundEnabled ? 'Sons ativados' : 'Sons desativados'}
          >
            {stats.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-slate-700" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {/* Reset Current Task button */}
          {canReset && onResetTask && (
            <button
              id="reset-task-btn"
              onClick={onResetTask}
              className="text-xs text-slate-500 hover:text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1 font-medium"
              title="Recomeçar tarefa"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Trocar Tarefa</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
