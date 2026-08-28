import React, { useState } from 'react';
import { ArrowRight, Lightbulb, Sparkles, BookOpen, CheckCircle, Compass } from 'lucide-react';
import { TASK_EXAMPLES, TaskExample } from '../data/taskExamples';

interface TaskInputViewProps {
  initialValue?: string;
  onSubmitTask: (taskTitle: string, suggestedSteps?: [string, string, string]) => void;
  onPlayClick: () => void;
}

export const TaskInputView: React.FC<TaskInputViewProps> = ({
  initialValue = '',
  onSubmitTask,
  onPlayClick,
}) => {
  const [taskText, setTaskText] = useState(initialValue);
  const [selectedExample, setSelectedExample] = useState<TaskExample | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    onPlayClick();
    onSubmitTask(taskText.trim(), selectedExample?.steps);
  };

  const handleSelectExample = (example: TaskExample) => {
    onPlayClick();
    setTaskText(example.title);
    setSelectedExample(example);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6 sm:py-10 animate-fade-in">
      {/* Welcoming Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/60 border border-slate-100 text-center relative overflow-hidden">
        {/* Playful top banner decorative */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/70 text-[#E65645] font-semibold text-xs sm:text-sm mb-4">
          <Sparkles className="w-4 h-4 text-[#FF7D6E]" />
          <span>Xô Procrastinação! Método 3 Passos</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 font-display tracking-tight mb-2">
          Qual é a sua grande missão de hoje?
        </h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto mb-6">
          Não precisa se preocupar com o tamanho da tarefa. Digite abaixo e vamos descomplicar juntos em 3 passos fáceis!
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              id="main-task-input"
              type="text"
              value={taskText}
              onChange={(e) => {
                setTaskText(e.target.value);
                if (selectedExample && e.target.value !== selectedExample.title) {
                  setSelectedExample(null);
                }
              }}
              placeholder="Ex: Fazer trabalho de História, Lição de Matemática..."
              maxLength={120}
              className="w-full px-5 py-4 sm:py-4.5 text-base sm:text-lg font-medium text-slate-800 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-[#FF7D6E] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#FF7D6E]/15 transition-all placeholder:text-slate-400 shadow-inner"
              autoFocus
            />
          </div>

          <button
            id="start-breakdown-btn"
            type="submit"
            disabled={!taskText.trim()}
            className={`w-full py-4 px-6 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-center gap-3 transition-all duration-200 shadow-lg ${
              taskText.trim()
                ? 'bg-[#FF7D6E] hover:bg-[#F26B5C] active:scale-[0.99] text-white shadow-[#FF7D6E]/30 cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            <span>Descomplicar em 3 Passos</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {/* Quick examples for student inspiration */}
        <div className="mt-8 pt-6 border-t border-slate-100 text-left">
          <div className="flex items-center gap-2 mb-3 text-xs sm:text-sm font-bold text-slate-600">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>Precisa de inspiração? Escolha um exemplo:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TASK_EXAMPLES.map((example, idx) => (
              <button
                key={idx}
                type="button"
                id={`task-example-${idx}`}
                onClick={() => handleSelectExample(example)}
                className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-2 ${
                  taskText === example.title
                    ? 'border-[#FF7D6E] bg-orange-50/70 text-slate-900 ring-2 ring-[#FF7D6E]/30'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/60 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div className="truncate">
                  <span className="block text-[10px] text-[#E65645] font-bold uppercase tracking-wider">
                    {example.category}
                  </span>
                  <span className="font-semibold">{example.title}</span>
                </div>
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
