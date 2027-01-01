import { cn } from "@/lib/cn";

const lines = [
  { text: '<section class="hero">', className: "top-[60%] left-[61%] text-[15px]" },
  { text: "display: grid;", className: "top-[66%] left-[67%] text-[17px]" },
  { text: "Next.js  Node.js", className: "top-[72%] left-[59%] text-[30px] tracking-tight" },
  { text: "SELECT * FROM projects;", className: "top-[82%] left-[63%] text-[15px]" },
  { text: "npm run build", className: "top-[88%] left-[70%] text-[17px]" },
  { text: "</>", className: "top-[93%] left-[61%] text-[22px]" },
];

export function BackgroundCode() {
  return (
    <div aria-hidden="true" className="drift-on-scroll pointer-events-none absolute inset-0 hidden select-none lg:block">
      <div className="enter-right-behind absolute inset-0">
        <div data-layer="code" className="absolute inset-0">
          {lines.map(({ text, className }) => (
            <span key={text} className={cn("absolute font-mono whitespace-nowrap text-[#d4d4d4]", className)}>
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
