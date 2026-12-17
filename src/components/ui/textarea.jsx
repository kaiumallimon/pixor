import { cn } from '../../lib/utils'

function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex min-h-24 w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-[15px] text-white shadow-xs transition-[color,box-shadow] outline-none placeholder:text-white/35',
        'focus-visible:border-accent focus-visible:ring-[3px] focus-visible:ring-accent/30',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
