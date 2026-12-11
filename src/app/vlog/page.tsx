import { pageMetadata } from '@/lib/page-metadata';
import VlogPageContent from '@/components/vlog/VlogPageContent';

export const metadata = pageMetadata(
  'Vlog',
  'Những video chia sẻ về công việc và quá trình làm Odoo.',
  '/vlog',
);

export default function VlogPage() {
  return <VlogPageContent />;
}
