import type { ReactNode } from "react";
import { darkPill } from "@/components/ui/pill";
import { cn } from "@/lib/cn";

type ViewerButtonProps = { label: string; onClick: () => void; children: ReactNode };

export function ViewerButton({ label, onClick, children }: ViewerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(darkPill, "size-11 shrink-0 justify-center [&_svg]:size-[18px]")}
    >
      {children}
    </button>
  );
}
