import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span className="flex size-9 items-center justify-center rounded-md bg-primary font-heading text-lg font-bold text-primary-foreground">
        JBS
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg font-bold uppercase tracking-wider text-foreground">
          Customs
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Est. Chaparral, NM
        </span>
      </span>
    </span>
  )
}
