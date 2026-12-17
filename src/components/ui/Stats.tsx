import { useEffect, useRef, useState } from 'react';
import { allProjects } from '../../data/allProjects';
import { projects } from '../../data/projects';

// Dải con số dưới hero. Số đếm lên một lần khi lọt vào màn hình (bỏ qua nếu người xem bật giảm chuyển động).
const STATS = [
  { n: projects.length, label: 'dự án hoàn thiện, có case study' },
  { n: allProjects.filter((p) => p.category.includes('Game')).length, label: 'game tự làm trong chưa đầy 4 tuần' },
  { n: allProjects.length, label: 'dự án tính cả bản nháp' },
  { n: 1, label: 'năm cầm máy ảnh' },
];

const pad = (n: number) => String(n).padStart(2, '0');

export default function Stats() {
  const ref = useRef<HTMLDListElement>(null);
  const [t, setT] = useState(0); // tiến độ đếm, 0 → 1

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setT(1);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / 900);
        setT(1 - (1 - k) ** 3);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <dl className="stats" ref={ref}>
      {STATS.map((s) => (
        <div key={s.label}>
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className="stats__n" aria-hidden="true">{pad(Math.round(s.n * t))}</span>
            <span className="sr-only">{s.n}</span>
            <span className="stats__label" aria-hidden="true">{s.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
