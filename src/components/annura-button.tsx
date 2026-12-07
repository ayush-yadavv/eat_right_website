import * as React from 'react'
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { cva, type VariantProps } from "class-variance-authority"

const annuraButtonVariants = cva(
  "group rounded-full px-6 h-14 text-base font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "border border-border/80 bg-surface text-text-main hover:bg-surface-hi",
        danger: "bg-error text-error-foreground hover:opacity-90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface AnnuraButtonProps 
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof annuraButtonVariants> {
  isLoading?: boolean;
  asChild?: boolean;
  nativeButton?: boolean;
}

export function AnnuraButton({ 
  variant,
  isLoading = false, 
  asChild = false,
  nativeButton,
  className,
  children,
  ...props 
}: AnnuraButtonProps) {
  const buttonContent = (
    <>
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </>
  );

  return (
    <Button 
      className={cn(annuraButtonVariants({ variant, className }))}
      disabled={isLoading || props.disabled}
      nativeButton={nativeButton ?? (asChild ? false : undefined)}
      render={asChild && React.isValidElement(children) ? children : undefined}
      {...props}
    >
      {!asChild ? buttonContent : null}
    </Button>
  )
}
