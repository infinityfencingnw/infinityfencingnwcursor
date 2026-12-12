"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-border/60 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Infinity Fencing NW home">
          <Image
            src="/brand/logo-black.png"
            alt="Infinity Fencing NW logo"
            width={1040}
            height={593}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav
            .filter((item) => item.href !== "/contact")
            .map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground",
                    active && "text-foreground underline decoration-cedar decoration-2 underline-offset-8",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={site.phone.href}
            className={cn(buttonVariants({ size: "lg" }), "h-9 bg-cedar px-3 text-white hover:bg-cedar/90 sm:h-10 sm:px-4")}
          >
            <PhoneIcon aria-hidden />
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">{site.phone.display}</span>
          </a>
          <Link
            href="/contact"
            className={cn(buttonVariants({ size: "lg" }), "h-9 bg-forest px-3 text-white hover:bg-forest/90 sm:h-10 sm:px-4")}
          >
            <MessageSquareIcon aria-hidden />
            <span className="sm:hidden">Contact</span>
            <span className="hidden sm:inline">Contact us</span>
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className={cn(buttonVariants({ variant: "outline", size: "icon-lg" }), "size-9 sm:size-10 lg:hidden")}
              aria-label="Open menu"
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="w-[85%] p-6">
              <SheetTitle className="font-heading text-lg">Menu</SheetTitle>
              <nav aria-label="Mobile" className="mt-2 flex flex-col">
                <Link href="/" onClick={() => setOpen(false)} className="border-b py-3 text-lg font-medium">
                  Home
                </Link>
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b py-3 text-lg font-medium"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto space-y-2 text-sm text-muted-foreground">
                <p>{site.hours.display}</p>
                <a href={`mailto:${site.email}`} className="block underline">
                  {site.email}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
