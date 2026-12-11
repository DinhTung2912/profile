import { journeys } from '@/data/journeys';
import JourneyTimeline from '@/components/journeys/JourneyTimeline';
import SectionHeading from '@/components/shared/SectionHeading';

export default function FeaturedJourneys() {
  const featured = journeys.filter((journey) => journey.featured).slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section className="section-space border-b border-border bg-surface-muted">
      <div className="site-container">
        <SectionHeading
          eyebrow="Nhật ký trải nghiệm"
          title="Hành trình nổi bật"
          action={{ label: 'Xem tất cả', href: '/journeys' }}
        />

        <div className="mt-8">
          <JourneyTimeline journeys={featured} />
        </div>
      </div>
    </section>
  );
}
