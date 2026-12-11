import { pageMetadata } from '@/lib/page-metadata';
import { journeys } from '@/data/journeys';
import JourneyTimeline from '@/components/journeys/JourneyTimeline';
import PageHeader from '@/components/shared/PageHeader';
import Breadcrumb from '@/components/shared/Breadcrumb';
import EmptyState from '@/components/shared/EmptyState';

export const metadata = pageMetadata(
  'Hành trình',
  'Những cột mốc trong quá trình học tập và làm việc với Odoo ERP.',
  '/journeys',
);

export default function JourneysPage() {
  const sorted = [...journeys].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <div className="page-space">
      <div className="site-container">
        <Breadcrumb items={[{ label: 'Hành trình' }]} />

        <PageHeader
          badge="Chặng đường"
          title="Hành trình"
          description="Những cột mốc trong quá trình học tập và làm việc với Odoo ERP — từ khi còn là thực tập sinh đến khi phát triển và vận hành hệ thống thực tế."
          aside={
            <dl className="flex gap-8 text-sm">
              <div>
                <dt className="label-field">
                  Cột mốc
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold text-foreground">
                  {journeys.length}
                </dd>
              </div>
              <div>
                <dt className="label-field">
                  Kinh nghiệm
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold text-foreground">2+ năm</dd>
              </div>
            </dl>
          }
        />

        {sorted.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title="Chưa có hành trình"
              description="Chưa có hành trình nào được chia sẻ."
            />
          </div>
        ) : (
          <section className="mt-9" aria-labelledby="danh-sach-hanh-trinh">
            <h2 id="danh-sach-hanh-trinh" className="sr-only">
              Danh sách hành trình
            </h2>

            <JourneyTimeline journeys={sorted} />
          </section>
        )}
      </div>
    </div>
  );
}
