import React from 'react';
import classNames from 'classnames';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={index} className="flex-1">
          <div
            className={classNames('px-4 py-2 border rounded-full', {
              'bg-blue-500 text-white': index <= currentStep,
              'bg-gray-200 text-gray-500': index > currentStep
            })}
          >
            {step}
          </div>
          {index < steps.length - 1 && (
            <div className="w-full h-0.5 bg-gray-300" />
          )}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
