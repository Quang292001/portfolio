import { experiments, projects, type Category, type Stage } from './projects';

/** Một dòng trong trang Dự án: gộp dự án chính và mục "Đang làm & thử nghiệm" về cùng một dạng. */
export type ProjectEntry = {
  key: string;
  /** Vị trí trong danh sách tuyển chọn (thứ tự "Nổi bật") */
  rank: number;
  date: string;
  title: string;
  description: string;
  tags: string[];
  category: Category[];
  stage: Stage;
  status: string;
  image: string;
  /** Link chính khi bấm vào thẻ: case study trong portfolio nếu có, không thì link đầu tiên. */
  href?: string;
  links: { label: string; href: string }[];
};

export const STAGES: Record<Stage, string> = { done: 'Hoàn thiện', demo: 'Bản demo & bài tập', wip: 'Đang làm' };
export const CATEGORIES: Category[] = ['Frontend', 'UI/UX', 'Game', 'Mobile'];

export const allProjects: ProjectEntry[] = [
  ...projects.map((p) => ({
    key: p.id,
    date: p.date,
    title: p.title,
    description: p.description,
    tags: p.tags,
    category: p.category,
    stage: 'done' as Stage,
    status: 'Hoàn thiện',
    image: p.hero?.image ?? p.mockup.image,
    href: p.href,
    links: p.links ?? [],
  })),
  ...experiments.map((e) => ({
    key: e.title,
    date: e.date,
    title: e.title,
    description: e.description,
    tags: e.tags,
    category: e.category,
    stage: e.stage,
    status: e.status ?? STAGES[e.stage],
    image: e.image,
    href: (e.links.find((l) => l.href.startsWith('/')) ?? e.links[0])?.href,
    links: e.links,
  })),
].map((p, rank) => ({ ...p, rank }));

export const SORTS = { 'noi-bat': 'Nổi bật', 'moi-nhat': 'Mới nhất', 'cu-nhat': 'Cũ nhất', 'a-z': 'Tên A–Z' } as const;
export type SortKey = keyof typeof SORTS;

export function sortProjects(list: ProjectEntry[], sort: string) {
  const out = [...list];
  if (sort === 'moi-nhat') out.sort((a, b) => b.date.localeCompare(a.date) || a.rank - b.rank);
  else if (sort === 'cu-nhat') out.sort((a, b) => a.date.localeCompare(b.date) || a.rank - b.rank);
  else if (sort === 'a-z') out.sort((a, b) => a.title.localeCompare(b.title, 'vi'));
  else out.sort((a, b) => a.rank - b.rank);
  return out;
}

/** "2026-12-11" → "12/2026" */
export const monthYear = (d: string) => `${d.slice(5, 7)}/${d.slice(0, 4)}`;

/** Bỏ dấu tiếng Việt để tìm "tang thu vo" vẫn ra "Tàng Thư Vỡ". */
export const fold = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

export function filterProjects(list: ProjectEntry[], q: string, category: string, stage: string) {
  const needle = fold(q.trim());
  return list.filter(
    (p) =>
      (!category || p.category.includes(category as Category)) &&
      (!stage || p.stage === stage) &&
      (!needle || fold([p.title, p.description, p.status, ...p.tags, ...p.category].join(' ')).includes(needle)),
  );
}
