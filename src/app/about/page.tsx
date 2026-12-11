import { pageMetadata } from '@/lib/page-metadata';
import StorySection from '@/components/about/StorySection';
import Timeline from '@/components/about/Timeline';
import SkillsSection from '@/components/about/SkillsSection';
import ProjectsSection from '@/components/about/ProjectsSection';

export const metadata = pageMetadata(
  'Về tôi',
  'Nguyễn Đình Tùng, Odoo Developer. Các dự án về bán hàng, kho, tích hợp và hành trình phát triển lên Odoo Technical Consultant.',
  '/about',
);

export default function AboutPage() {
  return (
    <>
      <StorySection />
      <ProjectsSection />
      <Timeline />
      <SkillsSection />
    </>
  );
}
