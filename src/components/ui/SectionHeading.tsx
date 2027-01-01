import { cn } from "@/lib/cn";
import { reveal } from "@/lib/reveal";

type SectionHeadingProps = { id: string; children: string; className?: string };

export function SectionHeading({ id, children, className }: SectionHeadingProps) {
  return (
    <div {...reveal()} className={cn("flex items-center gap-6", className)}>
      <Rule className="origin-right" />
      <h2 id={id} className="text-[13px] font-medium tracking-[0.22em] uppercase">
        {children}
      </h2>
      <Rule className="origin-left" />
    </div>
  );
}

function Rule({ className }: { className: string }) {
  return <span aria-hidden="true" className={cn("reveal-grow h-px flex-1 bg-current opacity-15", className)} />;
}
