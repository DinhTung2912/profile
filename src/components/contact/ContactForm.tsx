'use client';

import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { profile } from '@/data/profile';

const fieldClass = 'mt-1.5 w-full rounded-lg border border-border-strong bg-background px-3.5 py-2.5 text-base text-foreground focus:border-primary';

export default function ContactForm() {
  const [openedDraft, setOpenedDraft] = useState(false);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get('subject')).trim();
    const body = [
      String(data.get('message')).trim(),
      '',
      String(data.get('name')).trim(),
      String(data.get('email')).trim(),
    ].join('\r\n');

    setOpenedDraft(true);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="rounded-xl border border-border bg-surface p-5 sm:p-8">
      <h2 className="card-title text-xl text-foreground">Soạn email cho Tùng</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Điền lời nhắn rồi mở ứng dụng email để xem lại và gửi.
      </p>
      <form action={`mailto:${profile.email}`} method="post" encType="text/plain" onSubmit={openDraft} className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Họ tên
            <input className={fieldClass} name="name" autoComplete="name" required />
          </label>
          <label className="block text-sm font-medium">
            Email của bạn
            <input className={fieldClass} type="email" name="email" autoComplete="email" required />
          </label>
        </div>
        <label className="block text-sm font-medium">
          Tiêu đề
          <input className={fieldClass} name="subject" required />
        </label>
        <label className="block text-sm font-medium">
          Nội dung
          <textarea name="message" rows={6} className={`${fieldClass} resize-y`} required />
        </label>
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">
          <Mail className="size-4" aria-hidden="true" />
          Mở ứng dụng email
        </button>
        <p role="status" className="text-sm text-muted-foreground empty:hidden">
          {openedDraft && <>Nếu ứng dụng email chưa mở, bạn có thể sao chép nội dung và gửi tới <strong className="break-all">{profile.email}</strong>.</>}
        </p>
      </form>
    </section>
  );
}
