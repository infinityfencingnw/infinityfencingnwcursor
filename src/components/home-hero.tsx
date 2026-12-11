import Link from "next/link";
import { CalculatorIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { FenceCartoon } from "@/components/fence-story/fence-cartoon";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-background lg:h-[calc(100svh-4rem)] lg:max-h-[880px] lg:min-h-[700px] lg:bg-[#a8cbdd]"
    >
      <div className="relative z-20 mx-auto max-w-7xl px-4 pt-7 pb-6 sm:px-6 sm:pt-10 lg:pointer-events-none lg:pt-10">
        <div className="lg:pointer-events-auto lg:max-w-[620px] lg:rounded-3xl lg:bg-background/90 lg:px-8 lg:py-7 lg:shadow-2xl lg:ring-1 lg:ring-black/5 lg:backdrop-blur-md">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold tracking-wide text-forest uppercase">
            Veteran owned · Licensed &amp; insured
          </p>
          <h1
            id="hero-heading"
            className="text-[2.15rem] leading-[1.02] font-black text-forest-deep sm:text-5xl lg:text-[2.9rem] xl:text-[3.2rem]"
            style={{ fontStretch: "112%" }}
          >
            Kitsap County&apos;s fence contractor
          </h1>
          <p className="mt-3 text-base text-foreground/80 sm:text-lg">
            Wood fences on lifetime metal posts, chain link, vinyl, composite and more, built by your local Poulsbo crew.
          </p>
          <p className="mt-1.5 text-lg font-extrabold whitespace-nowrap text-cedar sm:text-xl">Nice fences. Nice people.</p>
          <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap">
            <Link
              href="/estimate"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-14 bg-cedar px-6 text-lg font-bold text-white shadow-lg shadow-cedar/30 hover:bg-cedar/90",
              )}
            >
              <CalculatorIcon className="size-5" aria-hidden /> Get my instant estimate
            </Link>
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "lg" }), "h-14 bg-forest px-6 text-lg font-bold text-white hover:bg-forest/90")}
            >
              <MessageSquareIcon className="size-5" aria-hidden /> Contact us
            </Link>
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <PhoneIcon className="size-4 text-cedar" aria-hidden />
            <span>
              Or call{" "}
              <a href={site.phone.href} className="font-bold text-forest-deep underline-offset-4 hover:underline">
                {site.phone.display}
              </a>
            </span>
            <span aria-hidden>·</span>
            <span>{site.hours.display}</span>
          </p>
        </div>
      </div>
      <FenceCartoon className="relative aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto" />
    </section>
  );
}
