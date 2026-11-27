import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "cn"

const textareaVariants = cva(
  "flex min-h-16 w-full px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        default:
          "field-sizing-content rounded-lg border border-input bg-transparent focus-visible:border-ring focus-visible:ring-3 dark:bg-input/30 dark:disabled:bg-input/80",
        letter:
  "field-sizing-fixed resize-none rounded-none border-0 border-b-2 border-border bg-transparent font-serif text-lg md:text-lg leading-[2rem] py-0 bg-local bg-[repeating-linear-gradient(transparent,transparent_1.9375rem,oklch(0.40_0.02_60_/_0.1)_1.9375rem,oklch(0.40_0.02_60_/_0.1)_2rem)] focus-visible:ring-0 focus-visible:border-primary",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Textarea({ className, variant = "default", ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(textareaVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Textarea, textareaVariants }