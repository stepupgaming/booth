// NoFaceTube UI kit: edit in nofacetube-kit/ui, then run sync.py. Local edits get overwritten.
"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    className="toaster group"
    style={
      {
        "--normal-bg": "var(--ink)",
        "--normal-text": "var(--ink-inverse)",
        "--normal-border": "var(--ink)",
        "--border-radius": "var(--radius)",
      } as React.CSSProperties
    }
    toastOptions={{
      classNames: {
        toast: "!font-sans !text-[13px] !shadow-none !py-2.5 !px-3.5",
        actionButton:
          "!bg-surface !text-ink !rounded-[3px] !font-semibold !text-xs",
      },
    }}
    {...props}
  />
);

export { Toaster };
