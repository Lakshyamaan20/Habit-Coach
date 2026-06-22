/**
 * StepProgress — horizontal pill-style step indicator used in the onboarding header.
 * Shows filled segments for completed steps, current step highlighted in ember.
 */
export default function StepProgress({ steps, current }) {
  return (
    <div className="flex items-center gap-1.5" role="progressbar" aria-valuenow={current + 1} aria-valuemax={steps.length} aria-label={`Step ${current + 1} of ${steps.length}: ${steps[current]}`}>
      {steps.map((label, i) => (
        <div
          key={label}
          title={label}
          className={[
            'h-1.5 rounded-full transition-all duration-300',
            i < current
              ? 'w-4 bg-ember/40'
              : i === current
              ? 'w-6 bg-ember'
              : 'w-4 bg-line'
          ].join(' ')}
        />
      ))}
    </div>
  )
}
