import type { Metadata } from 'next';

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  const shareTitle = `${title} — Nguyễn Đình Tùng`;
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
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description },
  };
}
