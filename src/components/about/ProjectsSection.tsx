import { projects } from '@/data/projects';
import SectionHeading from '@/components/shared/SectionHeading';

export default function ProjectsSection() {
  if (projects.length === 0) return null;

  // Group by employer, keeping the order the data file lists them in (newest first).
  const groups = projects.reduce<{ org: string; items: typeof projects }[]>((acc, project) => {
    const last = acc[acc.length - 1];
    if (last && last.org === project.org) last.items.push(project);
    else acc.push({ org: project.org, items: [project] });
    return acc;
  }, []);

  return (
    <section id="du-an" className="section-space border-t border-border">
      <div className="site-container">
        <SectionHeading
          eyebrow="Dự án"
          title="Những hệ thống mình đã làm"
          subtitle="Các dự án Odoo mình tham gia phát triển, tùy chỉnh, nâng cấp và đưa lên production."
        />

        <div className="mt-10 space-y-12">
          {groups.map((group) => (
            <div key={group.org} className="grid gap-x-10 gap-y-4 lg:grid-cols-[12rem_1fr]">
              {/* Employer as a left rail instead of repeating it on every row. */}
              <div className="lg:pt-6">
                <h3 className="label-caps">{group.org}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {group.items.length} dự án
                </p>
              </div>

              <ul className="divide-y divide-border border-t border-border">
                {group.items.map((project) => (
                  <li key={project.name} className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="card-title text-lg text-foreground sm:text-xl">
                        {project.name}
                      </h4>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {project.period}
                      </span>
                    </div>

                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Công nghệ">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-border bg-surface px-2 py-0.5 text-xs text-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
