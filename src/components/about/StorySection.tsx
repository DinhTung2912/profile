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
        <div className="grid grid-cols-[minmax(0,1fr)_4.25rem] items-center gap-x-4 gap-y-5 sm:grid-cols-[minmax(0,1fr)_30%] sm:gap-x-10 lg:gap-x-20">
          <div className="sm:self-end">
            <p className="eyebrow">{profile.title}</p>
            <h1 id="ten-tac-gia" className="display-title mt-3 text-balance">{profile.name}</h1>
          </div>
          <div className="media-frame aspect-4/5 overflow-hidden rounded-md sm:col-start-2 sm:row-span-2 sm:row-start-1">
            <Image src={profile.avatar} alt={`Chân dung ${profile.name}`} fill preload
              sizes="(max-width: 639px) 68px, (max-width: 1152px) 28vw, 20rem"
              className="object-cover" />
          </div>
          <div className="col-span-2 sm:col-span-1 sm:self-start">
            <p className="max-w-[38ch] font-serif text-xl leading-relaxed text-pretty sm:text-2xl">
              Khi thu ngân quét số sê-ri, kho cần ghi nhận đúng chiếc máy vừa bán.
              Mình viết phần mềm trên Odoo để hai bước đó khớp với nhau.
            </p>
            <div className="body-copy mt-5 space-y-3">
              <p>
                Ngoài bán hàng và quản lý kho, mình từng viết báo cáo doanh thu
                và đối soát dữ liệu giữa Odoo với hệ thống khác.
              </p>
              <p>
                Mình đang phát triển theo hướng <strong className="font-semibold text-foreground">Odoo Technical Consultant</strong>.
                Mình muốn cùng người dùng tìm hiểu quy trình, chọn phần có thể dùng sẵn trong Odoo
                và xác định phần cần viết thêm.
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
        </div>
      </div>
    </section>
  );
}
