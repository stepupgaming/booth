// NoFaceTube UI kit: edit in nofacetube-kit/ui, then run sync.py. Local edits get overwritten.
import { cn } from "@workspace/ui/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type * as React from "react";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 select-none items-center justify-center gap-[7px] whitespace-nowrap rounded-lg border font-semibold outline-none focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-45 [&_svg:not([class*='size-'])]:size-3.5 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground hover:border-red-button-hover hover:bg-red-button-hover",
        outline:
          "border-line-strong bg-surface font-medium text-ink hover:border-ink-2 hover:bg-surface-2 aria-expanded:border-ink-2 aria-expanded:bg-surface-2",
        secondary:
          "border-transparent bg-surface-raised font-medium text-ink hover:bg-surface-raised/70 aria-expanded:bg-surface-raised/70",
        ink: "border-ink bg-ink text-ink-inverse hover:opacity-85",
        ghost:
          "border-transparent bg-transparent font-medium text-ink-2 hover:bg-surface-2 hover:text-ink",
        destructive:
          "border-transparent bg-red-wash font-medium text-danger hover:bg-danger/15",
        link: "border-transparent px-0 font-medium text-ink underline-offset-4 hover:underline",
      },
      size: {
        xs: "h-6 gap-1 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-[26px] px-[9px] text-xs",
        default: "h-8 px-[13px] text-[13px]",
        lg: "h-9 px-4 text-sm",
        "icon-xs": "size-6 p-0 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-[26px] p-0",
        icon: "size-8 p-0",
        "icon-lg": "size-9 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      data-size={size}
      data-slot="button"
      data-variant={variant}
      type="button"
      {...props}
    />
  );
}

export { Button, buttonVariants };
