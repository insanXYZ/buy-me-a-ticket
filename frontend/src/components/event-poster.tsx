import { cn, formatEventDateShort } from "@/lib/utils";
import { allTiersSoldOut, type Event } from "@/lib/data";
import Image from "next/image";

type EventPosterProps = {
  event: Event;
  className?: string;
};

export function EventPoster({ event, className }: EventPosterProps) {
  const soldOut = allTiersSoldOut(event);
  return (
    <div
      className={cn(
        "relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-5 text-white",
        className,
      )}
    >
      {/* <Image */}
      {/*   src="/lisamona.jpeg" */}
      {/*   alt={`Poster ${event.title}`} */}
      {/*   fill */}
      {/*   className="object-cover transition-transform duration-300" */}
      {/* /> */}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40"
        aria-hidden="true"
      />

      {/* 3. Konten atas */}
      <div className="relative z-10 flex items-start justify-between gap-2">
        <span className="rounded-md bg-black/40 px-2 py-1 text-[11px] font-semibold backdrop-blur-sm">
          {event.category}
        </span>
        <span className="text-[10px] font-medium text-white/80">
          buy me a ticket presents
        </span>
      </div>

      {/* 4. Konten bawah */}
      <div className="relative z-10">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-tight [text-wrap:balance] sm:text-3xl">
          {event.title}
        </h3>
        <p className="mt-2 text-xs font-medium text-white/90">
          {formatEventDateShort(event.date, event.dateEnd)} · {event.city}
        </p>
        {soldOut && (
          <p className="mt-2 inline-block rounded-md bg-black/50 px-2 py-1 text-xs font-bold backdrop-blur-sm">
            Sold out
          </p>
        )}
      </div>
    </div>
  );
}
