import Link from "next/link";
import { CalculatorIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { site } from "@/lib/site";

export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-0.5 text-xs font-bold";
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(0,0,0,0.08)] backdrop-blur md:hidden"
    >
      <div className="flex h-16 items-stretch gap-2 px-2 py-2">
        <a href={site.phone.href} className={`${item} rounded-xl text-forest-deep hover:bg-secondary`}>
          <PhoneIcon className="size-5" aria-hidden /> Call
        </a>
        <Link href="/estimate" className={`${item} flex-[1.6] rounded-xl bg-cedar text-white`}>
          <CalculatorIcon className="size-5" aria-hidden /> Instant estimate
        </Link>
        <Link href="/contact" className={`${item} flex-[1.2] rounded-xl bg-forest text-white`}>
          <MessageSquareIcon className="size-5" aria-hidden /> Contact us
        </Link>
      </div>
    </nav>
  );
}
