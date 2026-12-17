import { useMemo } from 'react';
import { ArrowUpRight, LayoutGrid, List, Search, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { allProjects, CATEGORIES, filterProjects, monthYear, SORTS, sortProjects, STAGES, type ProjectEntry } from '../data/allProjects';

const pad = (n: number) => String(n).padStart(2, '0');
const isInternal = (href: string) => href.startsWith('/');

function Card({ p, n }: { p: ProjectEntry; n: number }) {
  const body = (
    <>
      <span className="pj-card__shot">
        <img src={p.image} alt="" loading="lazy" width={960} height={600} />
        <span className={`pj-card__status pj-card__status--${p.stage}`}>{p.status}</span>
      </span>
      <span className="pj-card__meta">
        KHUNG {pad(n)} · {monthYear(p.date)} · {p.category.join(' · ')}
      </span>
      <span className="pj-card__title">
        {p.title}
        {p.href && <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />}
      </span>
      <span className="pj-card__desc">{p.description}</span>
    </>
  );

  return (
    <li className="pj-card">
      {!p.href ? (
        <div className="pj-card__main">{body}</div>
      ) : isInternal(p.href) ? (
        <Link className="pj-card__main" to={p.href}>{body}</Link>
      ) : (
        <a className="pj-card__main" href={p.href} target="_blank" rel="noreferrer">{body}</a>
      )}
      <p className="pj-card__tags">{p.tags.join(' · ')}</p>
      <p className="pj-card__links">
        {p.links.length === 0 && <span className="pj-card__private">Chưa công khai</span>}
        {p.links.map((l) =>
          isInternal(l.href) ? (
            <Link key={l.label} to={l.href}>{l.label} →</Link>
          ) : (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
          ),
        )}
      </p>
    </li>
  );
}

// Trang tập hợp mọi dự án. Bộ lọc, sắp xếp và kiểu xem nằm trên URL (?q=&linh-vuc=&giai-doan=&sap-xep=&xem=) để gửi link vẫn giữ đúng kết quả.
export default function Projects() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = params.get('linh-vuc') ?? '';
  const stage = params.get('giai-doan') ?? '';
  const sort = params.get('sap-xep') ?? 'noi-bat';
  const list = params.get('xem') === 'danh-sach';

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => sortProjects(filterProjects(allProjects, q, category, stage), sort), [q, category, stage, sort]);
  const count = (c: string, s: string) => filterProjects(allProjects, q, c, s).length;
  const filtered = Boolean(q || category || stage);
  const clear = () => {
    const next = new URLSearchParams();
    for (const k of ['sap-xep', 'xem']) if (params.get(k)) next.set(k, params.get(k)!);
    setParams(next, { replace: true });
  };

  return (
    <div className="pj">
      <header className="pj-head">
        <p className="eyebrow">DỰ ÁN / {pad(allProjects.length)} KHUNG HÌNH</p>
        <h1 className="pj-title">
          <span className="block">Mọi thứ mình đã làm,</span>
          <span className="block">kể cả bản nháp.</span>
        </h1>
        <p className="body">
          Dự án hoàn thiện có case study đầy đủ. Bản demo và những thứ đang làm được ghi rõ trạng thái, để bạn biết mình
          đang xem cái gì.
        </p>
      </header>

      <div className="pj-tools">
        <label className="pj-search">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Tìm dự án</span>
          <input
            type="search"
            value={q}
            onChange={(e) => set('q', e.target.value)}
            placeholder="Tìm theo tên, công nghệ… (vd: react, game, figma)"
          />
          {q && (
            <button type="button" className="pj-search__clear" onClick={() => set('q', '')} aria-label="Xóa từ khóa">
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </label>

        <div className="pj-filters">
          <div className="pj-chips" role="group" aria-label="Lọc theo lĩnh vực">
            <span className="pj-chips__label">Lĩnh vực</span>
            {['', ...CATEGORIES].map((c) => (
              <button key={c || 'all'} type="button" aria-pressed={category === c} onClick={() => set('linh-vuc', c)}>
                {c || 'Tất cả'} <b>{count(c, stage)}</b>
              </button>
            ))}
          </div>
          <div className="pj-chips" role="group" aria-label="Lọc theo giai đoạn">
            <span className="pj-chips__label">Giai đoạn</span>
            {(['', 'done', 'demo', 'wip'] as const).map((s) => (
              <button key={s || 'all'} type="button" aria-pressed={stage === s} onClick={() => set('giai-doan', s)}>
                {s ? STAGES[s] : 'Tất cả'} <b>{count(category, s)}</b>
              </button>
            ))}
          </div>
        </div>

        <div className="pj-bar">
          <p className="pj-count" aria-live="polite">
            {results.length} / {allProjects.length} dự án
            {filtered && (
              <button type="button" onClick={clear}>
                Xóa bộ lọc
              </button>
            )}
          </p>
          <div className="pj-view">
            <label className="pj-sort">
              <span>Sắp xếp</span>
              <select value={sort} onChange={(e) => set('sap-xep', e.target.value === 'noi-bat' ? '' : e.target.value)}>
                {Object.entries(SORTS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </label>
            <div className="pj-toggle" role="group" aria-label="Kiểu xem">
              <button type="button" aria-pressed={!list} aria-label="Dạng lưới" onClick={() => set('xem', '')}>
                <LayoutGrid size={16} aria-hidden="true" />
              </button>
              <button type="button" aria-pressed={list} aria-label="Dạng danh sách" onClick={() => set('xem', 'danh-sach')}>
                <List size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {results.length ? (
        <ol className={`pj-grid${list ? ' pj-grid--list' : ''}`}>
          {results.map((p) => (
            <Card key={p.key} p={p} n={allProjects.indexOf(p) + 1} />
          ))}
        </ol>
      ) : (
        <div className="pj-empty">
          <p>Không có dự án nào khớp.</p>
          <button type="button" className="btn btn--secondary" onClick={clear}>
            Xóa bộ lọc
          </button>
        </div>
      )}
    </div>
  );
}
