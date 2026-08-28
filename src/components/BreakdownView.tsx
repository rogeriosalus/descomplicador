import React, { useState } from 'react';
import { ArrowLeft, Play, Sparkles, Check, Flame, HelpCircle } from 'lucide-react';
import { TaskStep } from '../types';

interface BreakdownViewProps {
  mainTask: string;
  initialSteps?: string[];
  onStartExecution: (steps: string[]) => void;
  onBackToTaskInput: () => void;
  onPlayClick: () => void;
}

export const BreakdownView: React.FC<BreakdownViewProps> = ({
  mainTask,
  initialSteps,
  onStartExecution,
  onBackToTaskInput,
  onPlayClick,
}) => {
  const [step1, setStep1] = useState(initialSteps?.[0] || '');
  const [step2, setStep2] = useState(initialSteps?.[1] || '');
  const [step3, setStep3] = useState(initialSteps?.[2] || '');

  const isComplete = step1.trim() && step2.trim() && step3.trim();

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete) return;
    onPlayClick();
    onStartExecution([step1.trim(), step2.trim(), step3.trim()]);
  };

  const handleApplyTemplate = (type: 'reading' | 'exercises' | 'writing') => {
    onPlayClick();
    if (type === 'reading') {
      setStep1('Ler com calma o texto ou página indicada');
      setStep2('Grifar ou anotar as 3 ideias mais importantes');
      setStep3('Fazer 3 perguntas de teste sobre o que leu');
    } else if (type === 'exercises') {
      setStep1('Separar material e resolver os primeiros 3 exercícios');
      setStep2('Fazer os exercícios restantes com calma');
      setStep3('Revisar os cálculos e conferir se não esqueceu nada');
    } else if (type === 'writing') {
      setStep1('Escrever 3 ideias principais no rascunho');
      setStep2('Escrever o começo e meio do texto');
      setStep3('Escrever o final e revisar a ortografia');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6 sm:py-8 animate-fade-in">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/60 border border-slate-100 relative">
        {/* Back navigation */}
        <button
          id="back-to-input-btn"
          onClick={onBackToTaskInput}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors mb-4 px-2 py-1 -ml-2 rounded-lg hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Alterar missão principal</span>
        </button>

        {/* Main Task Header Card */}
        <div className="bg-orange-50/70 border border-orange-200/80 rounded-2xl p-4 mb-6 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FF7D6E] text-white flex items-center justify-center shrink-0 font-bold text-base shadow-sm">
            🎯
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#E65645] uppercase tracking-wider block">
              Sua Missão Principal:
            </span>
            <p className="text-base sm:text-lg font-extrabold text-slate-800 leading-snug">
              {mainTask}
            </p>
          </div>
        </div>

        {/* Breakdown Explanation */}
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 font-display">
            Divida em 3 Pequenos Passos
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
            O segredo dos grandes campeões: cada passo é curtinho e rápido. Só 15 minutos para cada um!
          </p>
        </div>

        {/* 3 Step Inputs */}
        <form onSubmit={handleStart} className="space-y-4">
          {/* Step 1 */}
          <div className="space-y-1.5">
            <label className="text-xs sm:text-sm font-bold text-slate-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF7D6E] text-white flex items-center justify-center text-xs font-black shadow-xs">
                1
              </span>
              <span>Passo 1 (O Começo Fácil)</span>
              <span className="text-[10px] text-slate-400 font-normal ml-auto">ex: "Ler a página 10"</span>
            </label>
            <input
              id="step-1-input"
              type="text"
              value={step1}
              onChange={(e) => setStep1(e.target.value)}
              placeholder="O que você vai fazer primeiro para começar?"
              maxLength={90}
              className="w-full px-4 py-3 text-sm sm:text-base font-semibold text-slate-800 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-[#FF7D6E] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#FF7D6E]/15 transition-all shadow-inner"
              autoFocus
            />
          </div>

          {/* Step 2 */}
          <div className="space-y-1.5">
            <label className="text-xs sm:text-sm font-bold text-slate-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-700 text-white flex items-center justify-center text-xs font-black shadow-xs">
                2
              </span>
              <span>Passo 2 (O Coração da Tarefa)</span>
              <span className="text-[10px] text-slate-400 font-normal ml-auto">ex: "Grifar as partes importantes"</span>
            </label>
            <input
              id="step-2-input"
              type="text"
              value={step2}
              onChange={(e) => setStep2(e.target.value)}
              placeholder="Qual é a parte principal do trabalho?"
              maxLength={90}
              className="w-full px-4 py-3 text-sm sm:text-base font-semibold text-slate-800 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-[#FF7D6E] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#FF7D6E]/15 transition-all shadow-inner"
            />
          </div>

          {/* Step 3 */}
          <div className="space-y-1.5">
            <label className="text-xs sm:text-sm font-bold text-slate-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                3
              </span>
              <span>Passo 3 (A Finalização de Ouro)</span>
              <span className="text-[10px] text-slate-400 font-normal ml-auto">ex: "Fazer o resumo final"</span>
            </label>
            <input
              id="step-3-input"
              type="text"
              value={step3}
              onChange={(e) => setStep3(e.target.value)}
              placeholder="Como você vai concluir e revisar?"
              maxLength={90}
              className="w-full px-4 py-3 text-sm sm:text-base font-semibold text-slate-800 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-[#FF7D6E] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#FF7D6E]/15 transition-all shadow-inner"
            />
          </div>

          {/* Helper templates if stuck */}
          <div className="pt-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Preencher com modelo rápido:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                id="template-reading-btn"
                onClick={() => handleApplyTemplate('reading')}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition-colors"
              >
                📖 Leitura / Resumo
              </button>
              <button
                type="button"
                id="template-exercises-btn"
                onClick={() => handleApplyTemplate('exercises')}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition-colors"
              >
                ✏️ Exercícios / Contas
              </button>
              <button
                type="button"
                id="template-writing-btn"
                onClick={() => handleApplyTemplate('writing')}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition-colors"
              >
                📝 Redação / Texto
              </button>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-4">
            <button
              id="start-focus-timer-btn"
              type="submit"
              disabled={!isComplete}
              className={`w-full py-4 px-6 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-center gap-3 transition-all duration-200 shadow-lg ${
                isComplete
                  ? 'bg-[#FF7D6E] hover:bg-[#F26B5C] active:scale-[0.99] text-white shadow-[#FF7D6E]/30 cursor-pointer animate-pulse-gentle'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              }`}
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Ligar Foco no Passo 1 (15 Minutos)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
