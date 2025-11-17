import React from 'react';
import { useRouter } from 'next/navigation';

interface Step {
  number: number;
  label: string;
  path: string;
}

interface StepperProps {
  currentStep: number;
  steps: Step[];
}

export const Stepper: React.FC<StepperProps> = ({ currentStep, steps }) => {
  const router = useRouter();

  const handleStepClick = (path: string) => {
    router.push(path);
  };

  return (
    <div className="w-full mb-6 md:mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            {/* ステップ番号 */}
            <div className="flex flex-col items-center">
              <button
                onClick={() => handleStepClick(step.path)}
                className={`
                  w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-h5 font-bold transition-colors cursor-pointer
                  ${currentStep === step.number
                    ? 'bg-purple-800 text-white'
                    : currentStep > step.number
                    ? 'bg-purple-300 text-purple-800'
                    : 'bg-gray-200 text-gray-500'
                  }
                `}
              >
                {step.number}
              </button>
              <span
                className={`mt-2 text-caption md:text-body-pc whitespace-nowrap ${
                  currentStep === step.number
                    ? 'text-gray-1000 font-bold'
                    : 'text-gray-700'
                }`}
              >
                {step.label}
              </span>
            </div>

            {/* 接続線 */}
            {index < steps.length - 1 && (
              <div className="flex-1 mx-2 md:mx-4">
                <div
                  className={`h-0.5 transition-colors ${
                    currentStep > step.number
                      ? 'bg-purple-300'
                      : 'bg-gray-200'
                  }`}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

