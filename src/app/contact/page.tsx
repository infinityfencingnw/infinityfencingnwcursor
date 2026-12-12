import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, SectionHeading } from "@/components/sections";
import { InstagramIcon, TikTokIcon, YouTubeIcon } from "@/components/social-icons";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Us | Request a Fence Estimate",
  description: `Contact Infinity Fencing NW for a fence estimate. Call ${site.phone.display}, email ${site.email}, or send us your project details. Open daily 8am–6pm.`,
  path: "/contact",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  const mapsUrl = site.mapsUrl;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: `Contact ${site.legalName}`,
            url: `${site.url}/contact`,
            mainEntity: { "@id": `${site.url}/#business` },
          },
        ]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[2fr_3fr]">
        <div>
          <Breadcrumbs items={crumbs} />
          <div className="mt-6">
            <SectionHeading as="h1" eyebrow="Contact us" title="Get in touch with us">
              <p>
                Reach {site.legalName} (DBA {site.name}) for residential, commercial, security or temporary fencing
                across Kitsap County and the Olympic Peninsula. Call, email or send project details—we respond promptly
                during {site.hours.display.toLowerCase()}.
              </p>
            </SectionHeading>
          </div>
          <ul className="mt-8 space-y-5">
            <li className="flex gap-4">
              <PhoneIcon className="mt-1 size-5 text-cedar" aria-hidden />
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <a href={site.phone.href} className="text-xl font-bold text-forest-deep">{site.phone.display}</a>
              </div>
            </li>
            <li className="flex gap-4">
              <MailIcon className="mt-1 size-5 text-cedar" aria-hidden />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <a href={`mailto:${site.email}`} className="text-lg font-semibold break-all text-forest-deep">{site.email}</a>
              </div>
            </li>
            <li className="flex gap-4">
              <ClockIcon className="mt-1 size-5 text-cedar" aria-hidden />
              <div>
                <p className="text-sm text-muted-foreground">Hours</p>
                <p className="text-lg font-semibold text-forest-deep">{site.hours.display}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <MapPinIcon className="mt-1 size-5 text-cedar" aria-hidden />
              <div>
                <p className="text-sm text-muted-foreground">Based in</p>
                <p className="text-lg font-semibold text-forest-deep">
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region} {site.address.postalCode}
                </p>
                <p className="text-sm text-muted-foreground">
                  Serving Kitsap, Clallam, Jefferson, Mason &amp; Pierce Counties
                </p>
                <a href={mapsUrl} target="_blank" rel="noopener" className="text-sm font-semibold text-cedar underline underline-offset-2">
                  Find us on Google Maps
                </a>
              </div>
            </li>
          </ul>
          <div className="mt-8 flex gap-3">
            <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="rounded-full border bg-card p-3 hover:bg-secondary"><InstagramIcon className="size-5" /></a>
            <a href={site.social.tiktok} target="_blank" rel="noopener" aria-label="TikTok" className="rounded-full border bg-card p-3 hover:bg-secondary"><TikTokIcon className="size-5" /></a>
            <a href={site.social.youtube} target="_blank" rel="noopener" aria-label="YouTube" className="rounded-full border bg-card p-3 hover:bg-secondary"><YouTubeIcon className="size-5" /></a>
          </div>
        </div>
        <div className="lg:pt-16">
          <h2 className="sr-only">Request an estimate</h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
