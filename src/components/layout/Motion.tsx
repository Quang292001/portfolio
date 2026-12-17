import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Màn trập máy ảnh mở ra mỗi khi đổi trang (chỉ khi đổi đường dẫn, không chạy khi đổi bộ lọc hay #hash). */
export function Shutter() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!reduced()) setRun((n) => n + 1);
  }, [pathname]);

  // Gỡ màn trập bằng hẹn giờ (dài hơn animation 0,46 s) để nó không bao giờ che kẹt trang
  useEffect(() => {
    if (!run) return;
    const t = window.setTimeout(() => setRun(0), 600);
    return () => window.clearTimeout(t);
  }, [run]);

  if (!run) return null;
  return (
    <div className="shutter" key={run} aria-hidden="true">
      <i /><i />
    </div>
  );
}

// Những khối hiện dần khi cuộn tới. Hero không có trong danh sách để nội dung đầu trang hiện ngay.
const TARGETS = [
  '.section-intro', '.project-card', '.experiment', '.experiments__all', '.pj-head', '.pj-card',
  '.challenge', '.qa-flow', '.qa-decision', '.ff-decision', '.decision', '.impl', '.next-step',
  '.qa-shot', '.ff-palette', '.ff-visual-row', '.ff-screens', '.timeline__item', '.discipline',
  '.stage-step', '.games-journey__list li', '.about__bio',
].map((s) => `main ${s}`).concat('.footer__contact').join(', ');

/** Thêm lớp .rv cho các khối dưới màn hình đầu tiên và bật .rv-in khi chúng lọt vào khung nhìn. */
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (reduced() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const id = requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (el.closest('.hero') || el.classList.contains('rv')) return;
        // Khối nằm trong màn hình đầu tiên của trang thì để yên. Đo theo vị trí trong trang, không theo vị trí cuộn
        // hiện tại, vì lúc đổi trang trình duyệt còn đang cuộn mượt về đầu.
        if (el.getBoundingClientRect().top + window.scrollY < window.innerHeight * 0.92) return;
        el.classList.add('rv');
        io.observe(el);
      });
    });
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, [pathname]);
}
