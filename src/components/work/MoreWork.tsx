import { ArrowRightIcon } from "@/components/ui/icons";
import { Orbit } from "@/components/ui/Orbit";
import { workPreviews } from "@/content/more-projects";
import { reveal } from "@/lib/reveal";
import { WorkPreviews } from "./WorkPreviews";
import { OpenWorkLink, WorkCard } from "./WorkTransition";

export function MoreWork() {
  return (
    <div {...reveal()} className="mt-6">
      <WorkCard>
        <OpenWorkLink className="group block rounded-2xl bg-ink p-3 text-center shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.28)] sm:p-6">
          <span className="relative mb-3 inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 text-[15px] font-medium whitespace-nowrap text-white/85 transition-colors group-hover:border-white group-hover:text-white sm:mb-6">
            See more of my work
            <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            <Orbit />
          </span>
          <WorkPreviews previews={workPreviews} />
        </OpenWorkLink>
      </WorkCard>
    </div>
  );
}
