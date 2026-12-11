import { profile } from '@/data/profile';

export default function SkillsSection() {
  return (
    <section id="chuyen-mon" className="section-space border-t border-border bg-surface-muted">
      <div className="site-container">
        <h2 className="section-title">Kỹ năng và công cụ</h2>
        <dl className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skillGroups.map((group) => (
            <div key={group.category} className="border-t border-border-strong py-4">
              <dt className="font-semibold">{group.category}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {group.category === 'Odoo ERP' ? (
                  <ul className="space-y-2">
                    <li><strong className="font-medium text-foreground">Phát triển module</strong> · Odoo 14+, ORM, model, view, action, menu và workflow.</li>
                    <li><strong className="font-medium text-foreground">Phân quyền</strong> · Access Right và Record Rule.</li>
                    <li><strong className="font-medium text-foreground">Báo cáo</strong> · QWeb và Excel.</li>
                  </ul>
                ) : group.items.join(' · ')}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-9 max-w-2xl border-s-2 border-primary ps-5">
          <h2 className="card-title text-xl">Ngoài giờ làm</h2>
          <p className="mt-2 text-muted-foreground">
            Mình hay ra sân bóng, đọc sách và tìm hiểu cách quản lý tiền cá nhân.
            {profile.currentProject && (
              <> Gần đây mình bắt đầu viết cuốn <cite>{profile.currentProject.title}</cite>.
                <span className="mt-2 block text-sm font-semibold text-primary">{profile.currentProject.status}</span>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
