import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import type { ButtonHTMLAttributes } from "react";

const buttonStyles = cva(
  "inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        primary: "bg-primary-600 text-white shadow-soft hover:bg-primary-700 focus-visible:outline-primary-500",
        secondary:
          "border border-primary-200 text-primary-600 hover:border-primary-400 hover:text-primary-700 focus-visible:outline-primary-300",
        ghost: "text-slate-600 hover:text-primary-600 hover:bg-primary-50"
      },
      size: {
        default: "px-5 py-2",
        lg: "px-6 py-3 text-base",
        sm: "px-4 py-1.5 text-xs"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default"
    }
  }
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonStyles>;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return <button className={twMerge(buttonStyles({ variant, size }), className)} {...props} />;
}
