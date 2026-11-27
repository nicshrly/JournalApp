import * as React from "react";
import { cn } from "@/lib/utils";

const gapSizes = {
  sm: "1rem",
  md: "1.5rem",
  lg: "2rem"
};

const ruleStyles = {
  thin: "1px solid oklch(0.40 0.02 60)",
  thick: "2px solid oklch(0.40 0.02 60)",
  double: "3px double oklch(0.40 0.02 60)"
};

const ColumnLayout = React.forwardRef((
  {
    className,
    columns = 2,
    gap = "md",
    rule = true,
    dropCap = false,
    justified = true,
    balanceColumns = true,
    style,
    children,
    ...props
  },
  ref
) => {
  const ruleValue =
    rule === true
      ? ruleStyles.thin
      : rule === false
        ? "none"
        : ruleStyles[rule];

  return (
    <div
      ref={ref}
      className={cn(
        "font-body leading-relaxed",
        justified && "text-justify [hyphens:auto]",
        dropCap &&
          "[&>p:first-of-type]:first-letter:text-3xl [&>p:first-of-type]:first-letter:font-serif [&>p:first-of-type]:first-letter:font-bold [&>p:first-of-type]:first-letter:leading-none [&>p:first-of-type]:first-letter:mr-0.5",
        className
      )}
      style={{
        columnCount: columns,
        columnGap: gapSizes[gap],
        columnRule: ruleValue,
        columnFill: balanceColumns ? "balance" : "auto",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
});

ColumnLayout.displayName = "ColumnLayout";

const ColumnSpan = React.forwardRef(({ className, span = "all", children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        columnSpan: span,
      }}
      {...props}
    >
      {children}
    </div>
  );
});

ColumnSpan.displayName = "ColumnSpan";

export { ColumnLayout, ColumnSpan };
