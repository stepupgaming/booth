// NoFaceTube UI kit: edit in nofacetube-kit/ui, then run sync.py. Local edits get overwritten.
import { cn } from "@workspace/ui/lib/utils";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn(
        "pointer-events-none inline-flex h-[17px] w-fit min-w-4 select-none items-center justify-center gap-1 rounded-[3px] border border-line-strong in-data-[slot=tooltip-content]:border-transparent border-b-2 bg-paper in-data-[slot=tooltip-content]:bg-background/20 px-1 font-mono in-data-[slot=tooltip-content]:text-background text-[10.5px] text-ink-2 [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      data-slot="kbd"
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      className={cn("inline-flex items-center gap-1", className)}
      data-slot="kbd-group"
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
