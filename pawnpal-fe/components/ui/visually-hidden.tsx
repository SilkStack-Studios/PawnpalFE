"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean
  children: React.ReactNode
}

/**
 * VisuallyHidden component that hides content visually but keeps it accessible to screen readers.
 * Useful for accessibility requirements where content must be present for screen readers
 * but shouldn't be visible on screen.
 */
export function VisuallyHidden({
  className,
  children,
  asChild = false,
  ...props
}: VisuallyHiddenProps) {
  const visuallyHiddenStyles = cn(
    "absolute",
    "w-px h-px p-0",
    "-m-px overflow-hidden",
    "whitespace-nowrap",
    "border-0",
    "[clip:rect(0,0,0,0)]",
    className
  )

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...props,
      className: cn(visuallyHiddenStyles, children.props.className),
    } as any)
  }

  return (
    <span className={visuallyHiddenStyles} {...props}>
      {children}
    </span>
  )
}
