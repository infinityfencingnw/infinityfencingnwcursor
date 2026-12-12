import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Infinity Fencing NW" },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="text-sm font-bold tracking-[0.2em] text-cedar uppercase">404</p>
      <h1 className="mt-2 text-4xl font-black text-forest-deep">This gate doesn&apos;t lead anywhere</h1>
      <p className="mt-4 text-muted-foreground">The page you&apos;re looking for has moved or never existed.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
          Back to home
        </Link>
        <Link href="/services" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
          Fence services
        </Link>
        <Link href="/estimate" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
          Instant estimate
        </Link>
      </div>
    </section>
  );
}
