import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { HomeHero } from "@/components/home-hero";
import { JsonLd } from "@/components/json-ld";
import { QuickEstimate } from "@/components/quick-estimate";
import { EstimateCta, FaqList, PhotoGrid, SectionHeading, ServicesGrid, TrustBar } from "@/components/sections";
import { buttonVariants } from "@/components/ui/button";
import { areas } from "@/lib/areas";
import { generalFaqs } from "@/lib/faqs";
import { photoBySlug } from "@/lib/gallery";
import { faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const metalPost = photoBySlug("horizontal-cedar-fence-backyard-patio")!;
  const crew = photoBySlug("power-auger-digging-fence-post-holes")!;
  const featured = [
    "cedar-privacy-fence-trim-board",
    "custom-steel-frame-cedar-driveway-gate",
    "black-aluminum-horizontal-slat-privacy-fence",
    "framed-hog-panel-garden-fence-slope",
    "white-vinyl-privacy-fence-yard",
    "cedar-picket-fence-arbor-gate",
    "horizontal-cedar-privacy-screen-patio-pergola",
    "black-vinyl-coated-chain-link-fence-trees",
    "cedar-board-on-board-privacy-fence",
  ]
    .map((s) => photoBySlug(s)!)
    .filter(Boolean);

  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />
      <HomeHero />
      <QuickEstimate />
      <TrustBar />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Your local, licensed and insured fence contractor" title="It all begins with an idea">
              <p>
                To some people, a fence is not just a barrier. Add value and give off the vibe you are looking for.
                Whether it&apos;s backyard privacy in Poulsbo, a deer-proof garden on Bainbridge Island or a secure
                commercial perimeter in Bremerton, our veteran-owned crew builds it right.
              </p>
            </SectionHeading>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Wood fences on lifetime metal posts",
                "Chain link, vinyl & composite",
                "Security & commercial fencing",
                "Automated gates with electrical",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 font-medium">
                  <CheckIcon className="size-5 text-cedar" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/gallery" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 text-base")}>
                See our work <ArrowRightIcon aria-hidden />
              </Link>
              <Link href="/contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5 text-base")}>
                Request an estimate
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
              <Image
                src={metalPost.src}
                alt={metalPost.alt}
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-4 hidden w-44 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:block">
              <Image src={crew.src} alt={crew.alt} width={crew.width} height={crew.height} sizes="176px" className="aspect-[3/4] object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-secondary/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Veteran owned and operated" title="Fence services in Kitsap County">
              <p>Take a look at some of the stuff we can do, from classic cedar to commercial security.</p>
            </SectionHeading>
            <Link href="/services" className="font-semibold text-cedar underline underline-offset-4">
              All fence services →
            </Link>
          </div>
          <div className="mt-10">
            <ServicesGrid headingLevel="h3" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[2fr_3fr] lg:items-center">
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center">
          <SectionHeading eyebrow="Our specialty" title="Traditional wood fencing on lifetime 🤘 metal posts">
            <p>
              Enjoy the classic beauty of wood fencing reinforced with lifetime metal posts for superior strength and
              stability. Any wood fence style can be expertly crafted on lifetime metal posts, delivering the timeless
              beauty of wood with uncompromising strength and enduring structural integrity.
            </p>
            <p className="mt-3">
              We also install traditional wood posts upon request, giving you flexible options to match your preference
              and budget.
            </p>
            <Link href="/services/wood-fencing-metal-posts" className={cn(buttonVariants({ size: "lg" }), "mt-6 h-11 bg-cedar px-5 text-base text-white hover:bg-cedar/90")}>
              Explore wood on metal posts
            </Link>
          </SectionHeading>
          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              ["No rot at the ground line", "Galvanized steel won't decay in our wet Northwest soil like wood posts do."],
              ["Stands up to wind storms", "Steel posts set in concrete keep tall privacy fences straight through winter."],
              ["Every wood style", "Privacy, picket, board-on-board, horizontal, hog wire and split rail."],
              ["Classic wood look", "See warm cedar from your yard with the strength of steel inside."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border bg-card p-5">
                <dt className="font-heading text-lg font-bold text-forest-deep">{t}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <EstimateCta />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 rounded-3xl border bg-card p-6 sm:p-10 lg:grid-cols-2">
          <SectionHeading eyebrow="Plan your budget" title="Online estimate vs. on-site quote">
            <p>
              The Online Estimator gives a fast ballpark by style, height and footage. An on-site walk-through
              finalizes slope, soil, gates and 811 utility locates. Compare materials or read full pricing details.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pricing" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 text-base")}>
                Fence pricing
              </Link>
              <Link
                href="/guides/fence-materials"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5 text-base")}
              >
                Materials comparison
              </Link>
              <Link href="/faq" className="inline-flex items-center font-semibold text-cedar underline underline-offset-4">
                Read FAQs →
              </Link>
            </div>
          </SectionHeading>
          <ul className="grid gap-3 self-center text-sm sm:grid-cols-2">
            {[
              "Chain link ≈ $15–$25 / ft",
              "Cedar privacy ≈ $25–$45 / ft",
              "Vinyl / PVC ≈ $35–$60 / ft",
              "Composite ≈ $50–$85 / ft",
            ].map((t) => (
              <li key={t} className="rounded-xl border bg-secondary/40 px-4 py-3 font-medium text-forest-deep">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Make it stand out" title="Recent fence projects" />
          <Link href="/gallery" className="font-semibold text-cedar underline underline-offset-4">
            View the full gallery →
          </Link>
        </div>
        <div className="mt-10">
          <PhotoGrid photos={featured} />
        </div>
      </section>

      <section className="bg-forest py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.2em] text-cedar-light uppercase">Service areas</p>
            <h2 className="text-3xl font-black sm:text-4xl">Proudly serving the Olympic &amp; Kitsap Peninsula</h2>
            <p className="mt-4 text-lg text-white/80">
              Based in Poulsbo, we build fences for homes, farms, businesses and government facilities across Kitsap,
              Clallam, Jefferson, Mason and Pierce Counties.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/service-areas/${a.slug}`}
                  className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold transition hover:bg-cedar sm:text-base"
                >
                  <MapPinIcon className="size-4 shrink-0" aria-hidden /> {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <SectionHeading align="center" eyebrow="Questions" title="Fence installation FAQs" />
        <div className="mt-10">
          <FaqList faqs={generalFaqs} />
        </div>
      </section>

      <section id="contact" className="bg-secondary/50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[2fr_3fr]">
          <div>
            <SectionHeading eyebrow="Contact us" title="Get in touch with us">
              <p>
                We invite you to reach out for any inquiries regarding our professional fencing and construction
                services. Expect a prompt response as we address your needs with utmost care.
              </p>
            </SectionHeading>
            <ul className="mt-8 space-y-4 text-base">
              <li className="flex items-center gap-3">
                <ClockIcon className="size-5 text-cedar" aria-hidden /> <span><strong>Hours</strong> · {site.hours.display}</span>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="size-5 text-cedar" aria-hidden />
                <a href={`mailto:${site.email}`} className="break-all underline-offset-4 hover:underline">{site.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="size-5 text-cedar" aria-hidden />
                <a href={site.phone.href} className="font-semibold underline-offset-4 hover:underline">{site.phone.display}</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPinIcon className="size-5 text-cedar" aria-hidden /> Poulsbo, WA 98370 · Serving Kitsap, Clallam, Jefferson, Mason &amp; Pierce Counties
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
