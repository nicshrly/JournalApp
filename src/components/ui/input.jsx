import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"
import { cva } from "class-variance-authority"

const inputVariants = cva(
  "h-8 w-full min-w-0 px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        default:
          "rounded-lg border border-input bg-transparent focus-visible:border-ring focus-visible:ring-3 dark:bg-input/30",
        editorial:
          "rounded-none border-0 border-b border-border bg-transparent font-serif placeholder:font-serif focus-visible:ring-0 focus-visible:border-b-2 focus-visible:border-primary",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Input({ className, type, variant = "default", ...props }) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(inputVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Input, inputVariants }