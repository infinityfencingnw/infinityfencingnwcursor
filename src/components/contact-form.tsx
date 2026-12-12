"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2Icon, Loader2Icon, SendIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

export const projectTypes = [
  "Wood fence on metal posts",
  "Chain link",
  "Vinyl / PVC / composite",
  "Ornamental aluminum",
  "Security fencing",
  "Commercial / government",
  "Temporary fencing",
  "Custom gate",
  "Automated gate (with electrical)",
  "Not sure yet",
];

type Status = "idle" | "sending" | "sent";

function buildMailto(data: Record<string, string>) {
  const body = [
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Project address: ${data.address}`,
    `Project type: ${data.projectType}`,
    "",
    data.message,
  ].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(`Fence estimate request from ${data.name}`)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ defaultType = "" }: { defaultType?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const prefill = new URLSearchParams(window.location.search).get("message");
    if (prefill && messageRef.current && !messageRef.current.value) {
      messageRef.current.value = prefill.slice(0, 500);
    }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fallback?: string };
      if (res.ok && json.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (json.fallback === "mailto") {
        window.location.href = buildMailto(data);
        toast.info("Opening your email app so you can send your request directly.");
        setStatus("idle");
        return;
      }
      toast.error(json.error ?? `Something went wrong. Please call ${site.phone.display}.`);
      setStatus("idle");
    } catch {
      toast.error(`Couldn't send your message. Please call ${site.phone.display} or email ${site.email}.`);
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center rounded-2xl border bg-card p-10 text-center">
        <CheckCircle2Icon className="size-12 text-forest" aria-hidden />
        <h3 className="mt-4 text-2xl font-extrabold text-forest-deep">Thanks, we got it!</h3>
        <p className="mt-2 text-muted-foreground">
          We&apos;ll get back to you shortly. Need us sooner? Call{" "}
          <a href={site.phone.href} className="font-semibold text-cedar underline">
            {site.phone.display}
          </a>
          .
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border bg-card p-6 shadow-sm sm:grid-cols-2 sm:p-8">
      <div className="hidden" aria-hidden>
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="cf-name">Name *</Label>
        <Input id="cf-name" name="name" required maxLength={100} autoComplete="name" className="h-11" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="cf-phone">Phone *</Label>
        <Input id="cf-phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" className="h-11" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="cf-email">Email *</Label>
        <Input id="cf-email" name="email" type="email" required maxLength={150} autoComplete="email" className="h-11" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="cf-type">Project type</Label>
        <select
          id="cf-type"
          name="projectType"
          defaultValue={defaultType || "Not sure yet"}
          className="h-11 rounded-lg border border-input bg-transparent px-3 text-base outline-none md:text-sm focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {projectTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-1.5 sm:col-span-2">
        <Label htmlFor="cf-address">Project address</Label>
        <Input id="cf-address" name="address" maxLength={200} autoComplete="street-address" className="h-11" placeholder="Street, city" />
      </div>
      <div className="grid gap-1.5 sm:col-span-2">
        <Label htmlFor="cf-message">Tell us about your project *</Label>
        <Textarea
          id="cf-message"
          name="message"
          required
          maxLength={3000}
          rows={5}
          className="min-h-32"
          ref={messageRef}
          placeholder="Approximate length, height, style, gates, timeline…"
        />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          We only use your info to respond to your request. See our{" "}
          <a href="/privacy-policy" className="underline">
            privacy policy
          </a>
          .
        </p>
        <Button type="submit" size="lg" disabled={status === "sending"} className="h-12 w-full bg-cedar px-6 text-base text-white hover:bg-cedar/90 sm:h-11 sm:w-auto">
          {status === "sending" ? <Loader2Icon className="animate-spin" aria-hidden /> : <SendIcon aria-hidden />}
          {status === "sending" ? "Sending…" : "Request my estimate"}
        </Button>
      </div>
    </form>
  );
}
