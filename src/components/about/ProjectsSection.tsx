// Public examples are deliberately independent of the internal project catalog.
const cases = [
  {
    title: 'Bán hàng theo số sê-ri',
    problem: 'Khi bán một thiết bị tại quầy, thu ngân cần chọn đúng chiếc máy sẽ xuất kho.',
    contribution: 'Mình phát triển thao tác quét mã tại quầy và chỉnh cách tra cứu thiết bị theo mã sản phẩm và số sê-ri.',
    outcome: 'Chức năng quét mã đã được đưa vào sử dụng tại điểm bán.',
  },
  {
    title: 'Đặt hàng trên cổng doanh nghiệp',
    problem: 'Khách mua hàng cần theo dõi đơn và xem phiếu giao trực tuyến.',
    contribution: 'Mình phát triển luồng đặt hàng trên cổng Odoo và thiết kế mẫu phiếu giao bằng QWeb.',
    outcome: 'Khách có thể đặt hàng và xem phiếu giao ngay trên cổng.',
  },
  {
    title: 'Đối soát dữ liệu giữa hai hệ thống',
    problem: 'Khi số liệu ở hai hệ thống chênh nhau, người phụ trách nghiệp vụ cần biết bản ghi nào cần kiểm tra.',
    contribution: 'Mình phát triển phần tích hợp qua API và viết truy vấn PostgreSQL để đối chiếu dữ liệu.',
    outcome: 'Dữ liệu được đồng bộ giữa hai hệ thống để phục vụ đối soát.',
  },
];

export default function ProjectsSection() {
  return (
    <section id="du-an" className="section-space border-t border-border bg-surface-muted">
      <div className="site-container">
        <h2 className="section-title">Dự án tiêu biểu</h2>
        <div className="mt-8 divide-y divide-border-strong border-y border-border-strong">
          {cases.map((item, index) => (
            <details key={item.title} open={index === 0} className="group">
              <summary className="cursor-pointer list-none py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="card-title flex items-center justify-between gap-4 text-xl group-hover:text-primary sm:text-2xl">
                  {item.title}
                  <span aria-hidden="true" className="text-2xl font-light text-primary group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-2xl font-light text-primary group-open:block">−</span>
                </h3>
              </summary>
              <dl className="grid max-w-4xl gap-x-6 gap-y-2 pb-6 text-sm leading-relaxed sm:grid-cols-[10rem_1fr]">
                <dt className="font-semibold">Bài toán</dt>
                <dd className="text-muted-foreground">{item.problem}</dd>
                <dt className="font-semibold">Phần mình thực hiện</dt>
                <dd className="text-muted-foreground">{item.contribution}</dd>
                <dt className="font-semibold">Kết quả</dt>
                <dd className="text-muted-foreground">{item.outcome}</dd>
              </dl>
            </details>
          ))}
        </div>
        <div className="mt-10 max-w-3xl">
          <h3 className="card-title text-xl">Các công việc khác</h3>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
            <li>Nâng cấp phiên bản Odoo cho hệ thống bán hàng và kiểm thử các thao tác tại quầy trước khi chuyển đổi.</li>
            <li>Xây dựng module đặt lịch và trao đổi kết quả qua email. Thiết lập quyền xem, sửa cho thành viên trong nhóm dự án.</li>
            <li>Tùy chỉnh cách tính doanh thu, hoa hồng và viết báo cáo QWeb, Excel theo nhu cầu của bộ phận nghiệp vụ.</li>
            <li>Điều chỉnh biểu mẫu và luồng xử lý trên Odoo, hỗ trợ phát triển các phân hệ CRM, bán hàng và nhân sự.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
