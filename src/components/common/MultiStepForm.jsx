import React, { useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, AlertCircle, RotateCcw, X } from "lucide-react";
import { styles } from "@/theme/styles";

/**
 * Reusable fixed-height multi-step wizard wrapper for user creation/editing forms.
 * Keeps every step inside the exact same viewport-friendly height so pages never
 * require long vertical scrolling or resize awkwardly between steps.
 */
const MultiStepForm = ({
  steps = [],
  onSubmit,
  onReset,
  submitLabel = "Submit",
  submittingLabel = "Submitting...",
  isSubmitting = false,
  allowFreeNavigation = false,
  bodyHeightClass = "h-[calc(100vh-23rem)] min-h-[340px] max-h-[470px]",
  className = "",
  variant = "card", // "card" | "modal"
  currentStep: controlledStep,
  onStepChange,
  footerExtra = null,
}) => {
  const [internalStep, setInternalStep] = useState(0);
  const [stepError, setStepError] = useState("");
  const [completedSteps, setCompletedSteps] = useState({});
  const bodyRef = useRef(null);

  const showStepError = (message) => {
    setStepError(message);
    if (bodyRef.current && typeof bodyRef.current.scrollTo === "function") {
      bodyRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const activeStep =
    typeof controlledStep === "number" ? controlledStep : internalStep;

  const setActiveStep = (nextIndex) => {
    setStepError("");
    if (typeof onStepChange === "function") {
      onStepChange(nextIndex);
    }
    if (typeof controlledStep !== "number") {
      setInternalStep(nextIndex);
    }
  };

  if (!steps.length) return null;

  const totalSteps = steps.length;
  const isFirstStep = activeStep === 0;
  const isLastStep = activeStep === totalSteps - 1;
  const current = steps[activeStep] || steps[0];
  const progressPercent = Math.round(((activeStep + 1) / totalSteps) * 100);

  const runStepValidation = (stepIndex) => {
    const target = steps[stepIndex];
    if (target && typeof target.validate === "function") {
      const result = target.validate();
      if (result !== true) {
        const message =
          typeof result === "string" && result.trim()
            ? result
            : "Please complete all required fields in this step before continuing.";
        showStepError(message);
        return false;
      }
    }
    setStepError("");
    return true;
  };

  const handleNext = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    if (!runStepValidation(activeStep)) return;
    setCompletedSteps((prev) => ({ ...prev, [activeStep]: true }));
    if (!isLastStep) {
      setActiveStep(activeStep + 1);
    }
  };

  const handlePrev = () => {
    setStepError("");
    if (!isFirstStep) {
      setActiveStep(activeStep - 1);
    }
  };

  const handleStepClick = (targetIndex) => {
    if (targetIndex === activeStep) return;

    if (targetIndex < activeStep || allowFreeNavigation) {
      setActiveStep(targetIndex);
      return;
    }

    // Validate all intermediate steps before jumping forward in create mode
    for (let i = activeStep; i < targetIndex; i += 1) {
      if (!runStepValidation(i)) {
        setActiveStep(i);
        return;
      }
      setCompletedSteps((prev) => ({ ...prev, [i]: true }));
    }
    setActiveStep(targetIndex);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!isLastStep) {
      handleNext();
      return;
    }

    // Validate every step before calling final onSubmit so nothing hidden fails silently
    for (let i = 0; i < totalSteps; i += 1) {
      const target = steps[i];
      if (target && typeof target.validate === "function") {
        const result = target.validate();
        if (result !== true) {
          const message =
            typeof result === "string" && result.trim()
              ? result
              : `Please review Step ${i + 1} (${target.title}).`;
          setActiveStep(i);
          showStepError(message);
          return;
        }
      }
    }

    setStepError("");
    if (typeof onSubmit === "function") {
      await onSubmit(e);
    }
  };

  const handleResetClick = () => {
    setStepError("");
    setCompletedSteps({});
    setActiveStep(0);
    if (typeof onReset === "function") {
      onReset();
    }
  };

  const wrapperClasses =
    variant === "modal"
      ? `flex flex-col bg-white ${className}`
      : `${styles.card} flex flex-col ${className}`;

  return (
    <form onSubmit={handleFormSubmit} noValidate className={wrapperClasses}>
      {/* Stepper Header */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-background)] px-4 sm:px-6 pt-3.5 pb-3 shrink-0">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--color-primary-light)] text-[var(--color-primary)] shrink-0">
              Step {activeStep + 1} of {totalSteps}
            </span>
            <h2 className="text-sm sm:text-base font-semibold text-[var(--color-text)] truncate">
              {current.title}
            </h2>
            {current.description && (
              <span className="hidden md:inline text-xs text-[var(--color-text-secondary)] truncate">
                — {current.description}
              </span>
            )}
          </div>
          <span className="text-xs font-medium text-[var(--color-text-secondary)] shrink-0">
            {progressPercent}%
          </span>
        </div>

        {/* Step Pills */}
        <nav aria-label="Form steps" className="grid gap-2" style={{ gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))` }}>
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = index === activeStep;
            const isCompleted = index < activeStep || completedSteps[index];
            const isClickable =
              index < activeStep || allowFreeNavigation || isCompleted;

            return (
              <button
                key={step.id || step.title || index}
                type="button"
                onClick={() => handleStepClick(index)}
                className={`group flex items-center gap-2 px-2.5 py-2 rounded-lg border text-left transition-all ${
                  isActive
                    ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white shadow-sm"
                    : isCompleted
                    ? "bg-[var(--color-success-light)] border-[var(--color-success-border)] text-[var(--color-success-dark)]"
                    : isClickable
                    ? "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-body)] hover:border-[var(--color-primary-border)] hover:bg-[var(--color-primary-light)]"
                    : "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-medium)]"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                    isActive
                      ? "bg-white/20 text-white"
                      : isCompleted
                      ? "bg-[var(--color-success)] text-white"
                      : "bg-[var(--color-background)] text-[var(--color-text-secondary)]"
                  }`}
                >
                  {isCompleted && !isActive ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : StepIcon ? (
                    <StepIcon className="w-3.5 h-3.5" />
                  ) : (
                    index + 1
                  )}
                </span>
                <span className="min-w-0 hidden sm:block">
                  <span className="block text-xs font-semibold truncate">
                    {step.shortTitle || step.title}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-[var(--color-border)] rounded-full overflow-hidden mt-2.5">
          <div
            className="h-full bg-[var(--color-primary)] transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Fixed-Height Step Viewport — consistent across every step (errors render inside so outer height never changes) */}
      <div
        ref={bodyRef}
        data-testid="multistep-body"
        className={`${bodyHeightClass} overflow-y-auto px-4 sm:px-6 py-4 space-y-4`}
      >
        {stepError && (
          <div
            role="alert"
            className={`sticky top-0 z-10 ${styles.alert.error}`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{stepError}</span>
            </div>
            <button
              type="button"
              onClick={() => setStepError("")}
              aria-label="Dismiss error"
              className="p-0.5 rounded hover:bg-red-100 text-red-600 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
        {current.content}
      </div>

      {/* Sticky Footer Controls */}
      <div className="border-t border-[var(--color-border)] bg-[var(--color-background)] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={isFirstStep || isSubmitting}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg ${styles.button.outline} disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          {typeof onReset === "function" && (
            <button
              type="button"
              onClick={handleResetClick}
              disabled={isSubmitting}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg ${styles.button.outline} disabled:opacity-50`}
              title="Reset form"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
          {footerExtra}
        </div>

        <div className="flex items-center gap-2">
          {!isLastStep ? (
            <button
              key="multistep-next-btn"
              type="button"
              onClick={handleNext}
              disabled={isSubmitting}
              className={`inline-flex items-center gap-1.5 px-5 py-2 text-sm font-medium rounded-lg ${styles.button.primary} disabled:opacity-50`}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              key="multistep-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className={`inline-flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-lg ${styles.button.primary} disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{submittingLabel}</span>
                </>
              ) : (
                <span>{submitLabel}</span>
              )}
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

export default MultiStepForm;
