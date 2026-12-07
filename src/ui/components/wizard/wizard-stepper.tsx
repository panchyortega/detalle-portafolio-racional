import type { WIZARD_STEP_STATUS } from "./wizard.constants";
import {
  wizardStepIndicatorVariants,
  wizardStepVariants,
} from "./wizard.variants";

export type WizardStepStatus =
  (typeof WIZARD_STEP_STATUS)[keyof typeof WIZARD_STEP_STATUS];

export interface WizardStep {
  id: string;
  label: string;
  status: WizardStepStatus;
}

export interface WizardStepperProps {
  steps: WizardStep[];
}

export function WizardStepper({ steps }: WizardStepperProps) {
  const activeIndex = Math.max(
    0,
    steps.findIndex((step) => step.status === "active"),
  );

  return (
    <ol
      className="relative flex w-50 flex-col gap-4 border-l border-border-primary"
      style={{ "--wizard-active-step": `${activeIndex}` }}
    >
      <span aria-hidden className={wizardStepIndicatorVariants()} />
      {steps.map((step) => (
        <li
          key={step.id}
          aria-current={step.status === "active" ? "step" : undefined}
          className={wizardStepVariants({ status: step.status })}
        >
          {step.label}
        </li>
      ))}
    </ol>
  );
}
