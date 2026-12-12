import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CalculatorIcon, MedalIcon, MessageSquareIcon, PhoneIcon, ShieldCheckIcon, StarIcon, WrenchIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { photoBySlug, type Photo } from "@/lib/gallery";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <p className="mb-2 text-xs font-bold tracking-[0.2em] text-cedar uppercase">{eyebrow}</p>}
      <Tag className={cn("font-black text-forest-deep", Tag === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl")}>
        {title}
      </Tag>
      {children && <div className="mt-4 text-lg text-muted-foreground">{children}</div>}
    </div>
  );
}

export function TrustBar() {
  const items = [
    { icon: MedalIcon, title: "Veteran owned & operated", body: "Disciplined, dependable, on schedule." },
    { icon: ShieldCheckIcon, title: "Licensed & insured", body: "Your local Kitsap County contractor." },
    { icon: WrenchIcon, title: "Lifetime metal posts", body: "Wood fences that stay straight." },
    { icon: StarIcon, title: "Nice fences. Nice people.", body: "Friendly crews who respect your home." },
  ];
  return (
    <section aria-label="Why homeowners choose Infinity Fencing NW" className="bg-forest text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex items-start gap-3">
            <span className="rounded-xl bg-white/10 p-2.5">
              <Icon className="size-6 text-cedar-light" aria-hidden />
            </span>
            <div>
              <p className="font-heading font-bold">{title}</p>
              <p className="text-sm text-white/70">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServicesGrid({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => {
        const photo = photoBySlug(s.heroPhoto);
        return (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                {photo && (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                )}
                {s.badge && <Badge className="absolute top-3 left-3 bg-cedar text-white">{s.badge}</Badge>}
                {photo?.credit && <PhotoCredit photo={photo} linked={false} />}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <Heading className="text-xl font-extrabold text-forest-deep">{s.name}</Heading>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cedar">
                  Learn more <ArrowRightIcon className="size-4 transition group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function PhotoGrid({ photos, sizes = "(min-width: 1024px) 25vw, 50vw" }: { photos: Photo[]; sizes?: string }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {photos.map((ph, i) => (
        <li key={ph.src} className={cn("relative overflow-hidden rounded-xl bg-muted", i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square")}>
          <Image src={ph.src} alt={ph.alt} fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : sizes} className="object-cover transition duration-500 hover:scale-105" />
        </li>
      ))}
    </ul>
  );
}

export function PhotoCredit({ photo, linked = true }: { photo: Photo; linked?: boolean }) {
  if (!photo.credit) return null;
  const className = "absolute right-2 bottom-2 rounded bg-black/55 px-1.5 py-0.5 text-[10px] leading-tight text-white/90";
  return linked ? (
    <a href={photo.credit.href} target="_blank" rel="noopener noreferrer nofollow" className={cn(className, "hover:underline")}>
      {photo.credit.text}
    </a>
  ) : (
    <span className={className}>{photo.credit.text}</span>
  );
}

export function EstimateCta() {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-cedar px-6 py-12 text-white sm:px-12">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 opacity-15 lg:block" aria-hidden>
          <div className="h-full bg-[repeating-linear-gradient(90deg,transparent_0_22px,white_22px_40px)]" />
        </div>
        <div className="relative max-w-xl">
          <h2 className="text-3xl font-black sm:text-4xl">Wondering what your new fence will cost?</h2>
          <p className="mt-3 text-lg text-white/90">
            Get an instant price estimate for your fence project. No appointment needed!
          </p>
          <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
            <Link href="/estimate" className={cn(buttonVariants({ size: "lg" }), "h-12 bg-forest-deep px-6 text-base text-white hover:bg-forest-deep/90")}>
              <CalculatorIcon aria-hidden /> Get my instant fence estimate
            </Link>
            <a href={site.phone.href} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 border-white/60 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white")}>
              <PhoneIcon aria-hidden /> {site.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <Accordion className="rounded-2xl border bg-card px-5">
      {faqs.map((f) => (
        <AccordionItem key={f.q} value={f.q}>
          <AccordionTrigger className="py-4 text-left text-base font-semibold">{f.q}</AccordionTrigger>
          <AccordionContent keepMounted hiddenUntilFound className="text-base text-muted-foreground">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="font-medium text-foreground">
                {item.name}
              </span>
            ) : (
              <Link href={item.path} className="hover:text-foreground hover:underline">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  children,
  crumbs,
  image,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  crumbs: { name: string; path: string }[];
  image?: Photo;
}) {
  return (
    <section className="relative overflow-hidden border-b bg-secondary/60">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
        <div>
          <Breadcrumbs items={crumbs} />
          <div className="mt-6">
            <SectionHeading as="h1" eyebrow={eyebrow} title={title}>
              {children}
            </SectionHeading>
          </div>
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            {image.credit && <PhotoCredit photo={image} />}
          </div>
        )}
      </div>
    </section>
  );
}

export function ContactStrip() {
  return (
    <div className="grid gap-3 sm:flex sm:flex-wrap">
      <Link href="/estimate" className={cn(buttonVariants({ size: "lg" }), "h-12 bg-cedar px-5 text-base font-bold text-white hover:bg-cedar/90")}>
        <CalculatorIcon aria-hidden /> Get my instant estimate
      </Link>
      <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "h-12 bg-forest px-5 text-base font-bold text-white hover:bg-forest/90")}>
        <MessageSquareIcon aria-hidden /> Contact us
      </Link>
      <a href={site.phone.href} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-5 text-base")}>
        <PhoneIcon aria-hidden /> {site.phone.display}
      </a>
    </div>
  );
}
