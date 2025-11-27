import { cn } from "@/app/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white dark:bg-neutral-900 rounded-2xl shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-neutral-100 dark:border-neutral-800 overflow-hidden transition-all duration-300 active:scale-[0.98] hover:shadow-[0_8px_16px_-4px_rgba(0,0,0,0.08)] hover:-translate-y-0.5",
        className
      )}
    >
      {children}
    </div>
  );
}
