"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HomeIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/**
 * Home icon in the left corner of the header, shown once the page's own "Back to home" link
 * (marked with `data-back-home`) has scrolled under the header. It is taken
 * out of the centred row, so the other links do not move when it appears.
 */
export function HomeLink() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const backLink = document.querySelector("[data-back-home]");
    if (!backLink) return;
    // The top margin is the height of the header.
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 64),
      { rootMargin: "-64px 0px 0px 0px" },
    );
    observer.observe(backLink);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      href="/"
      aria-label="Home"
      className={cn(
        "absolute top-1/2 left-2 flex h-11 -translate-y-1/2 items-center px-3 text-white/75 transition-[color,opacity,visibility] duration-300 hover:text-white sm:left-5",
        !visible && "invisible opacity-0",
      )}
    >
      <HomeIcon className="size-[18px]" />
    </Link>
  );
}
