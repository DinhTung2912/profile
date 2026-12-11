import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import Breadcrumb from '@/components/shared/Breadcrumb';
import { profile } from '@/data/profile';

export default function StorySection() {
  return (
    <section className="page-space pb-12" aria-labelledby="ten-tac-gia">
      <div className="site-container">
        <Breadcrumb items={[{ label: 'Về tôi' }]} />
        <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(9rem,30%)] lg:gap-20">
          <div>
            <p className="eyebrow">{profile.title}</p>
            <h1 id="ten-tac-gia" className="display-title mt-3">{profile.name}</h1>
            <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed sm:text-2xl">
              Khi thu ngân quét số sê-ri tại quầy, kho cần biết chính xác thiết bị nào vừa bán.
              Đó là một trong những bài toán mình giải quyết trên Odoo.
            </p>
            <div className="body-copy mt-5 space-y-3">
              <p>
                Mình phát triển Odoo cho bán hàng và quản lý kho. Trước khi làm với điểm bán,
                mình từng viết báo cáo doanh thu và đối chiếu số liệu giữa các hệ thống.
              </p>
              <p>
                Mình muốn phát triển lên vai trò <strong className="font-semibold text-foreground">Odoo Technical Consultant</strong>.
                Phần việc mình muốn đi sâu hơn là ngồi cùng người dùng để làm rõ quy trình,
                xem Odoo đã đáp ứng được gì và giải thích vì sao một bước cần viết thêm.
              </p>
            </div>
            <nav aria-label="Các phần trong trang Về tôi" className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <Link href="#du-an" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                Xem dự án <ArrowDown aria-hidden="true" className="size-4" />
              </Link>
              <Link href="#kinh-nghiem" className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary">
                Kinh nghiệm và học vấn
              </Link>
              <Link href="#chuyen-mon" className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary">
                Kỹ năng
              </Link>
            </nav>
          </div>
          <div className="media-frame aspect-4/5 w-32 rounded-sm sm:w-full">
            <Image src={profile.avatar} alt={`Chân dung ${profile.name}`} fill preload
              sizes="(max-width: 639px) 8rem, (max-width: 1152px) 28vw, 20rem"
              className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
