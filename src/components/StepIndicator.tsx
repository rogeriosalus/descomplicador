import React from 'react';
import { CheckCircle2, Circle, Coffee, Sparkles } from 'lucide-react';
import { TaskStep } from '../types';

interface StepIndicatorProps {
  steps: TaskStep[];
  currentStepIndex: number;
  isBreakActive?: boolean;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  steps,
  currentStepIndex,
  isBreakActive = false,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto px-4 py-2">
      <div className="flex items-center justify-between relative">
        {/* Connecting line */}
        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1.5 bg-slate-200 rounded-full z-0">
          <div
            className="h-full bg-[#FF7D6E] transition-all duration-500 rounded-full"
            style={{
              width: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%`,
            }}
          />
        </div>

        {/* 3 Step nodes */}
        {steps.map((step, idx) => {
          const isCompleted = step.isCompleted;
          const isCurrent = idx === currentStepIndex;
          const isUpcoming = idx > currentStepIndex && !isCompleted;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 shadow-sm ${
                  isCompleted
                    ? 'bg-teal-500 text-white ring-4 ring-teal-100 scale-105'
                    : isCurrent
                    ? isBreakActive
                      ? 'bg-teal-500 text-white ring-4 ring-teal-200 animate-pulse-gentle'
                      : 'bg-[#FF7D6E] text-white ring-4 ring-[#FF7D6E]/25 scale-110'
                    : 'bg-white text-slate-400 border-2 border-slate-300'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : isCurrent && isBreakActive ? (
                  <Coffee className="w-5 h-5" />
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>

              <span
                className={`text-[11px] sm:text-xs font-semibold mt-1.5 max-w-[80px] sm:max-w-[100px] text-center truncate ${
                  isCompleted
                    ? 'text-teal-700 font-bold'
                    : isCurrent
                    ? isBreakActive
                      ? 'text-teal-700 font-bold'
                      : 'text-[#E65645] font-bold'
                    : 'text-slate-400'
                }`}
              >
                Passo {idx + 1}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
