import { Check } from 'lucide-react';
import { FORM_STEPS } from '../../utils/constants';

const ProgressBar = ({ currentStep, totalSteps, onStepClick }) => {
  const progress = Math.round(((currentStep - 1) / Math.max(totalSteps - 1, 1)) * 100);
  const completionPct = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs font-medium text-navy-700 mb-2">
        <span>Application Progress</span>
        <span>{completionPct}% Complete</span>
      </div>
      <div className="w-full bg-lightblue-100 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-gradient-to-r from-navy-800 to-lightblue-500 h-2.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${Math.max(progress, 8)}%` }}
        />
      </div>
      <div className="hidden md:grid grid-cols-7 gap-2 mt-4">
        {FORM_STEPS.map((item) => {
          const isCompleted = item.step < currentStep;
          const isActive = item.step === currentStep;
          const canJump = typeof onStepClick === 'function' && item.step < currentStep;
          return (
            <button
              key={item.step}
              type="button"
              disabled={!canJump}
              onClick={() => canJump && onStepClick(item.step)}
              className={`flex flex-col items-center text-center group ${
                canJump ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 transition-all ${
                  isCompleted
                    ? 'bg-green-600 text-white'
                    : isActive
                    ? 'bg-navy-800 text-white ring-4 ring-lightblue-100'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {isCompleted ? <Check size={14} /> : item.step}
              </div>
              <span
                className={`text-[11px] leading-tight font-medium ${
                  isActive
                    ? 'text-navy-800 font-semibold'
                    : isCompleted
                    ? 'text-green-700'
                    : 'text-gray-400'
                }`}
              >
                {item.title.replace(' Information', '')}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;
