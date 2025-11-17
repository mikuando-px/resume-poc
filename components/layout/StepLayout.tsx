'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Stepper } from '@/components/ui/Stepper';
import { Button } from '@/components/ui/Button';
import { steps } from '@/lib/stepperData';

interface StepLayoutProps {
  currentStep: number;
  totalSteps?: number;
  title: string;
  description?: string;
  children: React.ReactNode;
  onNext: () => void;
  onBack?: () => void;
  nextLabel?: string;
  backLabel?: string;
  nextDisabled?: boolean;
  showStepper?: boolean;
}

export const StepLayout: React.FC<StepLayoutProps> = ({
  currentStep,
  totalSteps = 10,
  title,
  description,
  children,
  onNext,
  onBack,
  nextLabel = '次へ',
  backLabel = '戻る',
  nextDisabled = false,
  showStepper = true,
}) => {
  const router = useRouter();
  
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-25 py-4 md:py-8">
      <div className="max-w-5xl mx-auto px-4">
        {showStepper && currentStep <= 10 && (
          <Stepper currentStep={currentStep} steps={steps} />
        )}
        
        <div className="bg-white rounded-lg shadow-user-view p-4 md:p-8 mb-6">
          <h1 className="text-h3 md:text-h2 text-gray-1000 mb-2">{title}</h1>
          {description && (
            <p className="text-body-sp md:text-body-pc text-gray-700 mb-6">{description}</p>
          )}
          
          <div className="mb-8">
            {children}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            {currentStep > 1 && (
              <Button variant="secondary" onClick={handleBack} className="w-full sm:w-auto">
                {backLabel}
              </Button>
            )}
            <Button 
              variant="primary" 
              onClick={onNext}
              disabled={nextDisabled}
              className={`w-full sm:w-auto ${currentStep === 1 ? 'sm:ml-auto' : ''}`}
            >
              {nextLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

