import type { Metadata } from 'next';

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  const shareTitle = `${title} — Nguyễn Đình Tùng`;
  const images = [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Nguyễn Đình Tùng — Odoo Developer' }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: 'vi_VN',
      siteName: 'Nguyễn Đình Tùng',
      title: shareTitle,
      description,
      url: path,
      images,
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images },
  };
}
