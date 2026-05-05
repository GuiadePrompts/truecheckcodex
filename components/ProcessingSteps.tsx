const STEPS = [
  "Upload received",
  "Analyzing image",
  "Generating mesh",
  "Applying texture",
  "Optimizing asset",
  "Complete",
];

type Props = {
  currentStep: number;
};

export function ProcessingSteps({ currentStep }: Props) {
  return (
    <ol className="space-y-3">
      {STEPS.map((step, index) => {
        const isDone = currentStep > index;
        const isActive = currentStep === index;

        return (
          <li
            key={step}
            className={`flex items-center gap-3 rounded-lg border p-3 text-sm transition ${
              isDone
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : isActive
                  ? "border-cyan-500/40 bg-cyan-500/10 text-cyan-200"
                  : "border-slate-800 bg-slate-900/60 text-slate-400"
            }`}
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs">
              {isDone ? "✓" : index + 1}
            </span>
            <span>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

export { STEPS };
