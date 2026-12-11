'use client';

import { useEffect, useId, useRef, useState } from 'react';
import styles from './ElephantGreeter.module.css';

const hiddenKey = 'tung-erp-elephant-hidden';

export default function ElephantGreeter() {
  const gradientId = `tungEleBody-${useId()}`;
  const [visible, setVisible] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  function greet() {
    window.clearTimeout(timer.current);
    setSpeaking(true);
    timer.current = window.setTimeout(() => setSpeaking(false), 5000);
  }

  useEffect(() => {
    try {
      if (localStorage.getItem(hiddenKey) === '1') return;
    } catch {
      // Storage can be unavailable in private browsing.
    }

    function hideGreeting() {
      window.clearTimeout(timer.current);
      setSpeaking(false);
    }
    window.addEventListener('scroll', hideGreeting, { passive: true });

    const frame = requestAnimationFrame(() => {
      setVisible(true);
      greet();
    });
    return () => {
      window.removeEventListener('scroll', hideGreeting);
      cancelAnimationFrame(frame);
      window.clearTimeout(timer.current);
    };
  }, []);

  function dismiss() {
    window.clearTimeout(timer.current);
    setVisible(false);
    try {
      localStorage.setItem(hiddenKey, '1');
    } catch {
      // Dismissal still applies for this visit.
    }
  }

  if (!visible) return null;

  return (
    <aside aria-label="Linh vật Tùng ERP" className={styles.greeter}>
      <span role="status" className={styles.bubble}>
        {speaking && <>Tùng ERP xin chào! <span className={styles.wave}>👋</span></>}
      </span>
      <button type="button" aria-label="Hiện lời chào của Tùng ERP" className="block size-full"
        onPointerEnter={greet} onFocus={greet} onClick={greet}>
        <svg viewBox="0 0 140 130" className={styles.elephant} aria-hidden="true">
            <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#a9b8d6"/>
                    <stop offset="1" stopColor="#7f93bd"/>
                </linearGradient>
            </defs>
            <ellipse cx="72" cy="124" rx="40" ry="5" fill="#0f172a" opacity=".12" className={styles.shadow}/>
            {/* đuôi */}
            <path d="M110 86 q12 2 12 14" stroke="#7f93bd" strokeWidth="4" fill="none" strokeLinecap="round" className={styles.tail}/>
            {/* thân + chân */}
            <ellipse cx="80" cy="88" rx="34" ry="28" fill={`url(#${gradientId})`}/>
            <rect x="54" y="100" width="15" height="22" rx="7" fill="#8fa1c8"/>
            <rect x="90" y="100" width="15" height="22" rx="7" fill="#8fa1c8"/>
            <path d="M56 119 h11 M92 119 h11" stroke="#f1f5f9" strokeWidth="3" strokeLinecap="round"/>
            {/* tai sau */}
            <ellipse cx="78" cy="52" rx="22" ry="25" fill="#93a6cc"/>
            {/* đầu */}
            <circle cx="50" cy="56" r="30" fill={`url(#${gradientId})`}/>
            {/* tai trước */}
            <g className={styles.ear}>
                <ellipse cx="74" cy="56" rx="20" ry="24" fill="#b7c4df"/>
                <ellipse cx="74" cy="57" rx="12" ry="16" fill="#f5b5c8" opacity=".75"/>
            </g>
            {/* vòi */}
            <path className={styles.trunk} d="M30 66 C18 74 14 88 22 96 C26 100 32 98 30 92 C27 86 30 80 38 76"
                  fill="none" stroke="#8fa1c8" strokeWidth="11" strokeLinecap="round"/>
            {/* mắt, má */}
            <ellipse cx="40" cy="50" rx="4.2" ry="5.2" fill="#1e293b" className={styles.eye}/>
            <circle cx="41.4" cy="48.2" r="1.4" fill="#fff"/>
            <ellipse cx="52" cy="64" rx="6" ry="3.6" fill="#f9a8c0" opacity=".8"/>
            <path d="M44 70 q5 4 9 0" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round"/>
            {/* nón nhỏ chữ T */}
            <path d="M40 28 L54 6 L64 30 Z" fill="#f97316"/>
            <circle cx="54" cy="6" r="4" fill="#facc15"/>
            <text x="52" y="25" fontSize="10" fontWeight="800" fill="#fff" textAnchor="middle" fontFamily="sans-serif">T</text>
        </svg>
      </button>
      <button type="button" aria-label="Ẩn linh vật" onClick={dismiss}
        className="absolute -top-4 right-0 grid size-6 place-items-center rounded-full border border-border bg-surface text-sm leading-none text-foreground">
        ×
      </button>
    </aside>
  );
}
