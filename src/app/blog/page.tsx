import { pageMetadata } from '@/lib/page-metadata';
import BlogClientPage from '@/components/blog/BlogClientPage';

export const metadata = pageMetadata(
  'Blog',
  'Ghi chép kỹ thuật về Odoo, Python, PostgreSQL và tích hợp hệ thống.',
  '/blog',
);

export default function BlogPage() {
  return <BlogClientPage />;
}
