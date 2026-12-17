import { cn } from '../../lib/utils'

function Label({ className, ...props }) {
  return (
    <label
      data-slot="label"
      className={cn(
        'flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase select-none',
        className,
      )}
      {...props}
    />
  )
}

export { Label }
