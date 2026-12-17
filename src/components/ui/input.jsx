import { cn } from '../../lib/utils'

function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-11 w-full min-w-0 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-[15px] text-white shadow-xs transition-[color,box-shadow] outline-none placeholder:text-white/35',
        'focus-visible:border-accent focus-visible:ring-[3px] focus-visible:ring-accent/30',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
