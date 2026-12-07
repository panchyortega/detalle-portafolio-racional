import { Icon } from "../icons/icons";
import type { WizardStep } from "../wizard/wizard-stepper";
import { WIZARD_STEP_STATUS } from "../wizard/wizard.constants";
import {
  progressStepperFillVariants,
  progressStepperKnobVariants,
  progressStepperSegmentVariants,
} from "./progress-stepper.variants";

export interface ProgressStepperProps {
  steps: WizardStep[];
}

export function ProgressStepper({ steps }: ProgressStepperProps) {
  return (
    <ol className="flex w-full items-center gap-2">
      {steps.map((step) =>
        step.status === WIZARD_STEP_STATUS.ACTIVE ? (
          <li key={step.id} aria-current="step" className={progressStepperKnobVariants()}>
            <Icon name="check" size="xs" />
            <span className="sr-only">{step.label}</span>
          </li>
        ) : (
          <li key={step.id} className={progressStepperSegmentVariants()}>
            {step.status === WIZARD_STEP_STATUS.COMPLETED ? (
              <span className={progressStepperFillVariants()} />
            ) : null}
            <span className="sr-only">{step.label}</span>
          </li>
        ),
      )}
    </ol>
  );
}
