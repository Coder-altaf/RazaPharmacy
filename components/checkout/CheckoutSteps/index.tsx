import React from "react";

export interface Step {
  id: number;
  label: string;
}

interface CheckoutStepsProps {
  currentStep: number;
  steps?: Step[];
}

const DEFAULT_STEPS: Step[] = [
  { id: 1, label: "Delivery Address" },
  { id: 2, label: "Payment Method" },
  { id: 3, label: "Review & Place Order" },
];

export const CheckoutSteps: React.FC<CheckoutStepsProps> = ({
  currentStep,
  steps = DEFAULT_STEPS,
}) => {
  return (
    <div className="w-full py-4 mb-6">
      <div className="flex items-center justify-between max-w-2xl mx-auto">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;

          return (
            <React.Fragment key={step.id}>
              {/* Step Circle & Label */}
              <div className="flex flex-col items-center relative z-10">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm transition-colors duration-200 ${
                    isCompleted
                      ? "bg-emerald-700 text-white"
                      : isActive
                        ? "bg-emerald-600 text-white ring-4 ring-emerald-100"
                        : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {isCompleted ? "✓" : step.id}
                </div>
                <span
                  className={`mt-2 text-xs sm:text-sm font-medium text-center ${
                    isActive || isCompleted
                      ? "text-emerald-800"
                      : "text-gray-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-1 mx-2 sm:mx-4 -mt-6 rounded bg-gray-200 overflow-hidden">
                  <div
                    className={`h-full bg-emerald-600 transition-all duration-300 ${
                      isCompleted ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
