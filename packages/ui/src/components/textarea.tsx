// NoFaceTube UI kit: edit in nofacetube-kit/ui, then run sync.py. Local edits get overwritten.
import { cn } from "@workspace/ui/lib/utils";
import type * as React from "react";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-16 w-full rounded-md border border-input bg-surface px-2.5 py-2 text-[13px] outline-none placeholder:text-muted-foreground focus-visible:border-ink disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className
      )}
      data-slot="textarea"
      {...props}
    />
  );
}

export { Textarea };
