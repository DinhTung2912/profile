import { timeline } from '@/data/profile';

export default function Timeline() {
  const experience = timeline.filter((item) => item.type === 'work')
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  const qualifications = timeline.filter((item) => item.type !== 'work');

  return (
    <section id="kinh-nghiem" className="section-space border-t border-border">
      <div className="site-container grid gap-10 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div>
          <h2 className="section-title">Kinh nghiệm làm việc</h2>
          <ol className="mt-6 divide-y divide-border border-t border-border">
            {experience.map((item) => (
              <li key={item.startedAt} className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr]">
                <span className="text-sm tabular-nums text-muted-foreground">{item.year}</span>
                <div>
                  <h3 className="card-title text-lg">{item.org}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary">{item.title}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="section-title">Học vấn và chứng chỉ</h2>
          <ul className="mt-6 divide-y divide-border border-t border-border">
            {qualifications.map((item) => (
              <li key={item.startedAt} className="py-5">
                <p className="text-sm tabular-nums text-muted-foreground">{item.year}</p>
                <h3 className="card-title mt-2 text-lg">{item.title}</h3>
                {item.org && <p className="mt-1 text-sm text-muted-foreground">{item.org}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
