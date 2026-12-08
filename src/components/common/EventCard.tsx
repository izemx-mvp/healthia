import { CalendarDays, Clock, MapPin } from "lucide-react";
import type { ReactNode } from "react";

import type { DentalEvent } from "@/data/events";
import { useBrand } from "@/lib/brand-context";
import { formatDate } from "@/lib/format";

/** Glass event card with a mono date block. `action` renders the call to action. */
export function EventCard({ event, action, detailed = false }: { event: DentalEvent; action?: ReactNode; detailed?: boolean }) {
  const brand = useBrand();
  const d = new Date(event.date);
  const day = d.getUTCDate();
  const month = new Intl.DateTimeFormat(brand.locale, { month: "short", timeZone: "UTC" }).format(d).replace(".", "");
  const year = d.getUTCFullYear();
  const range = event.endDate
    ? `Du ${formatDate(event.date, brand.locale, { day: "numeric", month: "long", timeZone: "UTC" })} au ${formatDate(event.endDate, brand.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}`
    : formatDate(event.date, brand.locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <article className="glass-card group relative flex h-full gap-5 overflow-hidden rounded-[1.75rem] p-5 transition-shadow duration-500 hover:shadow-brand-lg sm:p-6">
      <div className="bg-night-lab relative flex w-20 shrink-0 flex-col items-center justify-center self-start overflow-hidden rounded-2xl py-4 text-white">
        <span aria-hidden className="beam absolute inset-x-0 top-0 h-px" />
        <span className="font-mono text-3xl font-semibold leading-none tabular-nums">{String(day).padStart(2, "0")}</span>
        <span className="mt-1.5 text-readout text-brand-accent">{month}</span>
        <span className="mt-0.5 font-mono text-[10px] text-white/50">{year}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="w-fit rounded-full border border-brand-secondary/20 bg-brand-tint px-2.5 py-0.5 text-readout text-primary">
          {event.type}
        </span>
        <h3 className="mt-3 font-display text-xl font-extrabold leading-snug tracking-tight text-primary">{event.title}</h3>
        <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <CalendarDays className="size-4 shrink-0 text-brand-secondary" strokeWidth={1.5} aria-hidden />
            <span className="first-letter:uppercase">{range}</span>
          </li>
          <li className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-brand-secondary" strokeWidth={1.5} aria-hidden />
            <span className="font-mono text-xs">{event.time}</span>
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-brand-secondary" strokeWidth={1.5} aria-hidden />
            {event.venue}, {event.city}
          </li>
        </ul>
        {detailed && (
          <>
            <p className="mt-4 text-sm text-foreground">{event.summary}</p>
            <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-muted-foreground marker:text-brand-accent">
              {event.program.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </>
        )}
        {event.seats && (
          <p className="mt-4 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand-accent" aria-hidden />
            <span className="tabular-nums text-primary">{event.seats}</span> PLACES
          </p>
        )}
        {action && <div className="mt-auto pt-5">{action}</div>}
      </div>
    </article>
  );
}
