export default function DotGrid({ rows=1, cols=7, filledCount=0, size=9, gap=5, filledClassName='bg-ember', emptyClassName='bg-paper border border-line', className='' }) {
  const total = rows * cols
  return (
    <div className={className} style={{ display:'grid', gridTemplateColumns:`repeat(${cols}, ${size}px)`, gap:`${gap}px` }} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} style={{ width:size, height:size, borderRadius:'50%' }} className={i < filledCount ? filledClassName : emptyClassName} />
      ))}
    </div>
  )
}
