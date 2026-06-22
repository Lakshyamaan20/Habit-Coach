export default function StepProgress({ steps, current }) {
  return (
    <div className="flex items-center" role="progressbar" aria-valuenow={current + 1} aria-valuemin={1} aria-valuemax={steps.length}>
      {steps.map((label, i) => (
        <div key={label} className="flex items-center">
          <span
            className={`h-2.5 w-2.5 rounded-[3px] transition-colors duration-300 ${
              i <= current ? 'bg-ember' : 'bg-line'
            }`}
            title={label}
          />
          {i < steps.length - 1 && (
            <span className={`h-px w-8 sm:w-12 transition-colors duration-300 ${i < current ? 'bg-ember/50' : 'bg-line'}`} />
          )}
        </div>
      ))}
    </div>
  )
}
