import Link from "next/link";
import { CalculatorIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { site } from "@/lib/site";

export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-bold";
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-background/95 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(0,0,0,0.08)] backdrop-blur md:hidden"
    >
      <div className="flex h-14 items-stretch gap-2 px-2.5 pt-2">
        <a href={site.phone.href} className={`${item} text-forest-deep hover:bg-secondary`}>
          <PhoneIcon className="size-5" aria-hidden /> Call
        </a>
        <Link href="/estimate" className={`${item} flex-[1.55] bg-cedar text-white`}>
          <CalculatorIcon className="size-5" aria-hidden /> Instant estimate
        </Link>
        <Link href="/contact" className={`${item} flex-[1.15] bg-forest text-white`}>
          <MessageSquareIcon className="size-5" aria-hidden /> Contact us
        </Link>
      </div>
    </nav>
  );
}
