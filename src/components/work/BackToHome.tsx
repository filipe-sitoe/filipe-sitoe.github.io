import { ArrowLeftIcon } from "@/components/ui/icons";
import { CloseWorkLink } from "./WorkTransition";

export const backToHomeId = "back-to-home";

export function BackToHome() {
  return (
    <CloseWorkLink
      id={backToHomeId}
      className="group inline-flex items-center gap-1.5 text-[15px] text-white/60 transition-colors hover:text-white"
    >
      <ArrowLeftIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
      Back to home
    </CloseWorkLink>
  );
}
