import { Container } from "@/components/layout/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { LinkedInIcon, MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import { darkPill } from "@/components/ui/pill";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/reveal";

const links = [
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
  { label: "WhatsApp", href: site.whatsapp, Icon: WhatsAppIcon },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="flex min-h-[calc(100lvh-4rem-var(--footer-h)+1px)] scroll-mt-16 flex-col justify-center bg-ink text-white"
    >
      <Container className="py-16 text-center">
        <h2
          id="contact-title"
          {...reveal()}
          className="text-[clamp(2.5rem,1.5rem+4vw,4.5rem)] leading-none font-semibold tracking-[-0.045em]"
        >
          {"Let's work together."}
        </h2>
        <p {...reveal(100)} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-balance text-white/60">
          Have a project in mind or an opportunity to discuss? Send me a message.
        </p>

        <div {...reveal(200)} className="mt-12">
          <a
            href={`mailto:${site.email}`}
            className="group mx-auto inline-flex max-w-full items-center gap-3 text-xl font-medium tracking-tight sm:text-3xl"
          >
            <MailIcon className="size-6 shrink-0 text-white/50 sm:size-7" />
            <span className="underline decoration-white/25 decoration-2 underline-offset-[10px] transition-colors [overflow-wrap:anywhere] group-hover:decoration-white">
              {site.email}
            </span>
          </a>
        </div>

        <ul {...reveal(300)} className="mt-12 flex flex-wrap justify-center gap-3">
          {links.map(({ label, href, Icon }) => (
            <li key={label}>
              <ExternalLink href={href} className={cn(darkPill, "h-11 gap-2 px-5 text-[15px] font-medium")}>
                <Icon className="size-4" />
                {label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
