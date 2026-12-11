import { Project } from '../lib/types';

/**
 * Chỉ mô tả phạm vi công việc và công nghệ. KHÔNG đưa vào đây: tên máy chủ, IP,
 * cổng, tên database/container, đường dẫn repo nội bộ, mật khẩu, tên người của
 * phía khách hàng.
 */
export const projects: Project[] = [
  {
    name: 'Hệ thống DMS & cổng B2B — phân phối thiết bị',
    org: 'Minara',
    period: '2026',
    summary:
      'Phát triển cổng B2B cho khách hàng doanh nghiệp: luồng đơn hàng trên portal, module kho có quản lý IMEI/serial, và hệ thống phiếu giao hàng tách riêng giữa bản portal và bản in nội bộ.',
    stack: ['Odoo 19', 'Python', 'QWeb', 'PostgreSQL'],
  },
  {
    name: 'POS & quản lý IMEI — bán lẻ thiết bị',
    org: 'Minara',
    period: '2026',
    summary:
      'Đưa Point of Sale lên production với tính năng quét IMEI tại quầy và đồng bộ đơn hàng qua API. Xử lý bài toán IMEI trùng tên trên nhiều mã sản phẩm ở tầng lot và tồn kho.',
    stack: ['Odoo 17', 'Point of Sale', 'Python', 'PostgreSQL'],
  },
  {
    name: 'Nâng cấp Odoo 17 → 19 — bán lẻ thiết bị',
    org: 'Minara',
    period: '2026',
    summary:
      'Chuyển hệ thống sang Odoo 19 trên nền Community, xử lý phần dữ liệu còn tham chiếu tới các module Enterprise khiến view lõi bị lỗi sau khi phục hồi.',
    stack: ['Odoo 19', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'Nâng cấp Odoo 18 → 19 — bán lẻ',
    org: 'Minara',
    period: '2026',
    summary:
      'Migrate hệ thống bán hàng và POS lên Odoo 19, kiểm thử nghiệp vụ trên bản sao dữ liệu trước khi đưa production sang bản mới.',
    stack: ['Odoo 19', 'Point of Sale', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'Hệ thống quản lý đặt lịch (Booking)',
    org: 'Minara',
    period: '2026',
    summary:
      'Xây dựng module đặt lịch theo bộ yêu cầu nhiều hạng mục: luồng duyệt, đánh giá, dọn dữ liệu, cùng quy trình email hai chiều cho việc nộp và phản hồi kết quả.',
    stack: ['Odoo 19', 'Python', 'Mail Gateway'],
  },
  {
    name: 'Quản lý dự án & phân quyền theo vai trò',
    org: 'Minara',
    period: '2026',
    summary:
      'Xây dựng cơ chế phân quyền ba mức trên form dự án dựa theo vai trò thành viên trong nhóm, kiểm soát ai được sửa phần yêu cầu kỹ thuật và ai chỉ được xem.',
    stack: ['Odoo 19', 'Python', 'Security Rule'],
  },
  {
    name: 'Module doanh thu & hoa hồng',
    org: 'DoctorCheck',
    period: '2024 – 2026',
    summary:
      'Xây dựng và tùy chỉnh các module tính doanh thu, hoa hồng, dịch vụ và khách hàng phục vụ vận hành nội bộ.',
    stack: ['Odoo', 'Python', 'ORM', 'PostgreSQL'],
  },
  {
    name: 'Tích hợp Odoo ↔ hệ thống HIS',
    org: 'DoctorCheck',
    period: '2024 – 2026',
    summary:
      'Đồng bộ, kiểm tra và đối soát dữ liệu giữa Odoo và hệ thống HIS bên ngoài qua REST API và XML-RPC.',
    stack: ['REST API', 'XML-RPC', 'Odoo Controller', 'JSON API'],
  },
  {
    name: 'Báo cáo & phân quyền nghiệp vụ',
    org: 'DoctorCheck',
    period: '2024 – 2026',
    summary:
      'Phát triển báo cáo QWeb/Excel và cấu hình phân quyền ở cả hai tầng access right và record rule theo yêu cầu nghiệp vụ.',
    stack: ['QWeb Report', 'Excel Report', 'Access Right', 'Record Rule'],
  },
  {
    name: 'Tùy chỉnh module theo yêu cầu khách hàng',
    org: 'Tada Labs',
    period: '2024',
    summary:
      'Customize model, form view, tree view, menu, action và workflow phục vụ quy trình nội bộ lẫn yêu cầu riêng của khách hàng.',
    stack: ['Odoo', 'Python', 'XML', 'JavaScript'],
  },
  {
    name: 'Module CRM, Sales và HR',
    org: 'Tam Khoa Corporation',
    period: '2023 – 2024',
    summary:
      'Hỗ trợ phát triển hệ thống Odoo cho ba module CRM, Sales và HR; tùy chỉnh view, menu và action.',
    stack: ['Odoo', 'CRM', 'Sales', 'HR'],
  },
];
