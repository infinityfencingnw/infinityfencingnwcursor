import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/sections";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Infinity Fencing NW collects, uses and protects the information you send through our website contact form.",
  path: "/privacy-policy",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Privacy policy", path: "/privacy-policy" },
];

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-black text-forest-deep">Privacy Policy</h1>
      <p className="mt-2 text-muted-foreground">Effective Date: September 14, 2026</p>
      <div className="mt-8 space-y-6 text-base leading-relaxed [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-forest-deep [&_ul]:list-disc [&_ul]:pl-6">
        <p>
          This Privacy Policy describes how we collect, use, and handle your personal information when you visit our
          website and use our contact form.
        </p>
        <h2>1. Information We Collect</h2>
        <p>When you fill out and submit our website&apos;s contact form, we collect the personal information you choose to provide. This typically includes:</p>
        <ul>
          <li>Name</li>
          <li>Phone number</li>
          <li>Address</li>
          <li>Email address</li>
          <li>Any text or details you type into the message field</li>
        </ul>
        <h2>2. How We Use Your Information</h2>
        <p>
          We use this information solely to respond to your inquiries, answer your questions, and provide customer
          support. We do not use this information for marketing newsletters unless you explicitly opt-in elsewhere.
        </p>
        <h2>3. Data Storage and Third-Party Sharing</h2>
        <p>
          We do not sell, rent, or trade your personal information. Your form submissions are securely processed by our
          website host and email delivery provider, which deliver your message directly to our inbox. The instant
          estimator runs entirely in your browser and does not send the numbers you enter to us unless you choose to
          include them in a message.
        </p>
        <h2>4. Data Security &amp; Retention</h2>
        <p>
          We maintain reasonable administrative and technical security measures to protect the information delivered to
          our email inbox. We retain these emails only as long as necessary to fulfill the purpose of your inquiry or
          maintain our ongoing business relationship.
        </p>
        <h2>5. Your Rights &amp; Contact Us</h2>
        <p>
          Depending on your location, you may have the right to request access to or deletion of the personal
          information you sent us. If you have any questions about this policy or want us to delete your emails, please
          contact us directly at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-cedar underline">
            {site.email}
          </a>
          .
        </p>
      </div>
    </article>
  );
}
