'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface StepperProps {
  currentStep: number;
  totalSteps: number;
  steps: string[];
}

export default function Stepper({ currentStep, totalSteps, steps }: StepperProps) {
  return (
    <div className="w-full">
      {/* Mobile view */}
      <div className="flex items-center justify-between md:hidden px-4 py-2 bg-soft-rose/40 rounded-xl border border-primary-red/5">
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Current Step
          </span>
          <span className="text-base font-bold text-primary-red">
            {steps[currentStep - 1]}
          </span>
        </div>
        <div className="text-sm font-bold text-text-secondary bg-white px-3 py-1.5 rounded-lg border border-primary-red/10 shadow-sm">
          Step <span className="text-primary-red">{currentStep}</span> of {totalSteps}
        </div>
      </div>

      {/* Desktop view */}
      <div className="hidden md:flex items-center justify-between w-full relative">
        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isCompleted = currentStep > stepNum;
          const isActive = currentStep === stepNum;

          return (
            <React.Fragment key={step}>
              {/* Connector line */}
              {idx > 0 && (
                <div
                  className={`flex-1 h-0.5 mx-2 transition-all duration-300 ${
                    currentStep > idx ? 'bg-primary-red' : 'bg-text-muted/20'
                  }`}
                />
              )}

              {/* Step indicator */}
              <div className="flex flex-col items-center relative z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 font-bold ${
                    isCompleted
                      ? 'bg-primary-red border-primary-red text-white'
                      : isActive
                      ? 'bg-white border-primary-red text-primary-red shadow-md shadow-primary-red/10 scale-110'
                      : 'bg-white border-text-muted/25 text-text-muted'
                  }`}
                >
                  {isCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : stepNum}
                </div>
                <span
                  className={`absolute -bottom-6 whitespace-nowrap text-xs font-semibold transition-all duration-300 ${
                    isActive ? 'text-primary-red scale-105' : 'text-text-muted'
                  }`}
                >
                  {step}
                </span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
