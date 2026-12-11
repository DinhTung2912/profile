import { projects } from '@/data/projects';
import SectionHeading from '@/components/shared/SectionHeading';

export default function ProjectsSection() {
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
          title="Dự án Odoo"
          subtitle="Những hệ thống mình đã tham gia phát triển, từ quầy bán hàng và kho đến báo cáo doanh thu."
        />

        <article className="mt-8 border-s-2 border-primary ps-4 sm:ps-6">
          <p className="eyebrow">Dự án cá nhân · Đang phát triển</p>
          <h3 className="card-title mt-2 text-xl sm:text-2xl">Quản lý tài chính cá nhân trên Odoo 20</h3>
          <p className="mt-2 max-w-[65ch] text-base leading-7 text-muted-foreground">
            Mình đang xây dựng một bộ công cụ trên Odoo 20 để quản lý thu chi, ngân sách và
            những việc cá nhân hằng ngày.
          </p>
          <ul className="mt-3 max-w-[65ch] list-disc space-y-2 ps-5 text-base leading-7 text-muted-foreground marker:text-primary">
            <li><strong className="font-medium text-foreground">Tài chính.</strong> Đối chiếu số dư, theo dõi hóa đơn đến hạn và so sánh tiền hoàn thẻ dự kiến với số thực nhận.</li>
            <li><strong className="font-medium text-foreground">Đồ dùng và voucher.</strong> Tra vị trí cất đồ, theo dõi thời hạn bảo hành và xem voucher nào sắp hết hạn.</li>
            <li><strong className="font-medium text-foreground">Bể cá thành tích.</strong> Bể cá ghi nhận những lần mình trả xong một khoản nợ hoặc đạt mục tiêu tiết kiệm.</li>
          </ul>
        </article>
        <div className="mt-8 space-y-10 lg:mt-10 lg:space-y-12">
          {groups.map((group) => (
            <div key={group.org} className="grid gap-x-10 gap-y-4 lg:grid-cols-[12rem_1fr]">
              {/* Employer as a left rail instead of repeating it on every row. */}
              <div className="flex items-baseline gap-3 border-s-2 border-primary ps-3 lg:block lg:self-start">
                <h3 className="card-title text-lg">{group.org}</h3>
                <p className="text-sm lg:mt-1 text-muted-foreground">
                  {group.items.length} dự án
                </p>
              </div>

              <ul className="divide-y divide-border border-t border-border">
                {group.items.map((project) => (
                  <li key={project.name} className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="card-title text-lg text-balance text-foreground sm:text-xl">
                        {project.name}
                      </h4>
                      <span className="text-sm tabular-nums text-muted-foreground">
                        {project.period}
                      </span>
                    </div>

                    <p className="mt-2 max-w-[65ch] text-base leading-7 text-muted-foreground">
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
