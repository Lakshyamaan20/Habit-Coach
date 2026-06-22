/**
 * The signature visual motif of the app: a grid of small squares,
 * borrowed from bullet-journal habit trackers and contribution graphs.
 * Used three ways across the app:
 *   1. Ambient background texture (low opacity, large)
 *   2. Onboarding step progress (filledCount = current step)
 *   3. Phase 2 will reuse this directly as the daily check-in grid
 */
export default function DotGrid({
  rows = 6,
  cols = 18,
  filledCount = 0,
  size = 6,
  gap = 6,
  filledClassName = 'bg-ember',
  emptyClassName = 'bg-line',
  className = ''
}) {
  const total = rows * cols

  return (
    <div
      className={`grid ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap }}
      aria-hidden="true"
    >
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`block rounded-[2px] transition-colors duration-300 ${
            i < filledCount ? filledClassName : emptyClassName
          }`}
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  )
}
