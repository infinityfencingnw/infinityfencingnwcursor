import Image from "next/image";
import Link from "next/link";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react";
import { InstagramIcon, TikTokIcon, YouTubeIcon } from "@/components/social-icons";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Image
            src="/brand/logo-white.png"
            alt="Infinity Fencing NW"
            width={1040}
            height={593}
            className="h-14 w-auto"
          />
          <p className="font-heading text-lg font-semibold text-white">{site.tagline}</p>
          <p className="text-sm">
            {site.legalName} (DBA {site.name}). Your local, licensed and insured fence contractor. Veteran owned and
            operated in Poulsbo, WA.
          </p>
          <div className="flex gap-3">
            <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Infinity Fencing NW on Instagram" className="rounded-full bg-white/10 p-2.5 transition hover:bg-cedar">
              <InstagramIcon className="size-5" />
            </a>
            <a href={site.social.tiktok} target="_blank" rel="noopener" aria-label="Infinity Fencing NW on TikTok" className="rounded-full bg-white/10 p-2.5 transition hover:bg-cedar">
              <TikTokIcon className="size-5" />
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener" aria-label="Infinity Fencing NW on YouTube" className="rounded-full bg-white/10 p-2.5 transition hover:bg-cedar">
              <YouTubeIcon className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold tracking-widest text-white uppercase">Fence services</h2>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-cedar-light">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/estimate" className="hover:text-cedar-light">
                Instant fence estimate
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-cedar-light">
                Fence pricing
              </Link>
            </li>
            <li>
              <Link href="/guides/fence-materials" className="hover:text-cedar-light">
                Materials comparison
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-cedar-light">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold tracking-widest text-white uppercase">Service areas</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-areas/${a.slug}`} className="hover:text-cedar-light">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <address className="space-y-3 text-sm not-italic">
          <h2 className="mb-4 text-sm font-bold tracking-widest text-white uppercase">Contact us</h2>
          <a href={site.phone.href} className="flex items-center gap-2 hover:text-cedar-light">
            <PhoneIcon className="size-4 text-cedar-light" aria-hidden /> {site.phone.display}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 break-all hover:text-cedar-light">
            <MailIcon className="size-4 shrink-0 text-cedar-light" aria-hidden /> {site.email}
          </a>
          <p className="flex items-center gap-2">
            <ClockIcon className="size-4 text-cedar-light" aria-hidden /> {site.hours.display}
          </p>
          <p className="flex items-start gap-2">
            <MapPinIcon className="mt-0.5 size-4 text-cedar-light" aria-hidden />
            <span>
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
              <br />
              Serving greater {site.region}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheckIcon className="size-4 text-cedar-light" aria-hidden /> Licensed, insured &amp; veteran owned
          </p>
          <p className="text-xs text-white/50">WA L&amp;I {site.license.number}</p>
        </address>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {site.legalName}. {site.tagline}
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy policy
            </Link>
            <Link href="/faq" className="hover:text-white">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
