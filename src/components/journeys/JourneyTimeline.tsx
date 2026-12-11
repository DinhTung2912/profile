import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Journey } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface JourneyTimelineProps {
  journeys: readonly Journey[];
}

export default function JourneyTimeline({ journeys }: JourneyTimelineProps) {
  return (
    <ol role="list" className="ms-1.5 divide-y divide-border border-s border-border-strong">
      {journeys.map((journey) => (
        <li key={journey.slug}>
          <Link
            href={`/journeys/${journey.slug}`}
            className="group relative grid gap-x-8 gap-y-2 py-6 ps-5 pe-2 sm:grid-cols-[8rem_minmax(0,1fr)] sm:py-8 sm:ps-7"
          >
            <span
              className="absolute -start-[5px] top-8 size-[9px] rounded-full border border-primary bg-background group-hover:bg-primary group-focus-visible:bg-primary sm:top-10"
              aria-hidden="true"
            />
            <time
              dateTime={journey.date}
              className="text-sm leading-6 font-semibold text-primary tabular-nums"
            >
              {formatDate(journey.date)}
            </time>

            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 sm:gap-x-8">
              <div>
                <p className="meta-row text-xs">
                  <span className="eyebrow">{journey.category || 'Hành trình'}</span>
                  {journey.location && (
                    <>
                      <span className="meta-sep" aria-hidden="true">•</span>
                      <span>{journey.location}</span>
                    </>
                  )}
                </p>
                <h3 className="card-title mt-2 text-xl text-foreground group-hover:text-primary group-focus-visible:text-primary sm:text-2xl">
                  {journey.title}
                </h3>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {journey.description}
                </p>
              </div>
              <ArrowUpRight
                className="mt-1 size-5 text-muted-foreground group-hover:text-primary group-focus-visible:text-primary"
                aria-hidden="true"
              />
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
