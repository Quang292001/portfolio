import { ArrowUpRight, Figma, Github, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionIntro from '../components/ui/SectionIntro';
import { TagList } from '../components/ui/Tag';

type Img = { src: string; w: number; h: number; alt: string };
type Item = { eyebrow: string; title: string; text: string };

export type ProductStudy = {
  eyebrow: string;
  title: string[];
  summary: string;
  links: { label: string; href: string; icon: 'arrow' | 'figma' | 'github' }[];
  hero: Img;
  /** Video demo thay cho ảnh hero (ảnh hero làm ảnh bìa) */
  video?: { src: string; caption: string };
  /** Con số đo được từ chính sản phẩm, kèm nguồn */
  metrics?: { value: string; label: string }[];
  metricsNote?: string;
  status: string;
  metadata: { label: string; value: string }[];
  challenge: { eyebrow: string; heading: string[]; text: string; goalsTitle: string; goals: { n: string; title: string; text: string }[] };
  flow: { eyebrow: string; heading: string; description: string; steps: { n: string; title: string; text: string }[]; image: Img };
  decisions: { eyebrow: string; heading: string; items: Item[] };
  gallery: { eyebrow: string; heading: string; description: string; images: Img[] };
  implementation: {
    eyebrow: string;
    heading: string;
    description: string;
    path: string;
    tree: string[];
    stack: string[];
    priorities: { title: string; text: string }[];
    next: { title: string; text: string };
  };
};

const ICONS = { arrow: ArrowUpRight, figma: Figma, github: Github };
const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Case study cho dự án sản phẩm (Q.Archives, RoboOps, PropTech). theme là lớp đổi màu trong qarchives.css.
export default function ProductCaseStudy({ d, theme }: { d: ProductStudy; theme: string }) {
  const { challenge, flow, decisions, gallery, implementation } = d;

  return (
    <div className={`qacs ${theme}`}>
      <section className="cs-intro" aria-labelledby="pcs-title">
        <Link className="cs-back" to="/#projects">← Tất cả dự án</Link>
        <p className="eyebrow">{d.eyebrow}</p>
        <h1 id="pcs-title" className="cs-title qa-title">
          {d.title.map((l) => (
            <span className="block" key={l}>{l}</span>
          ))}
        </h1>
        <div className="cs-summary">
          <p className="body">{d.summary}</p>
          <div className="cs-links">
            {d.links.map((l, i) => {
              const Icon = ICONS[l.icon];
              return (
                <a key={l.href} className={`btn ${i === 0 ? 'qa-btn qa-btn--primary' : 'btn--secondary'}`} href={l.href} target="_blank" rel="noreferrer">
                  {l.label} <Icon size={15} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
        <figure className="qa-shot">
          {d.video ? (
            // File WebM ghi bằng MediaRecorder không có thời lượng, nên phát lặp như ảnh động thay vì dùng thanh tua
            <video
              src={d.video.src}
              poster={d.hero.src}
              width={d.hero.w}
              height={d.hero.h}
              muted
              loop
              playsInline
              autoPlay={!reduceMotion}
              controls={reduceMotion}
              aria-label={d.video.caption}
            />
          ) : (
            <img src={d.hero.src} width={d.hero.w} height={d.hero.h} alt={d.hero.alt} />
          )}
          {d.video && <figcaption className="qa-shot__cap">{d.video.caption}</figcaption>}
        </figure>
        {d.metrics && (
          <div className="qa-metrics">
            <dl>
              {d.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
            {d.metricsNote && <p>{d.metricsNote}</p>}
          </div>
        )}
        <dl className="meta-grid">
          {d.metadata.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
        <div className="disclosure">
          <Info size={18} strokeWidth={1.5} aria-hidden="true" />
          <p>{d.status}</p>
        </div>
      </section>

      <section className="cs-section cs-section--paper">
        <p className="eyebrow">{challenge.eyebrow}</p>
        <div className="challenge">
          <div className="challenge__problem">
            <h2 className="heading">
              {challenge.heading.map((l) => (
                <span className="block" key={l}>{l}</span>
              ))}
            </h2>
            <p className="body">{challenge.text}</p>
          </div>
          <div className="challenge__goals">
            <h3 className="challenge__title">{challenge.goalsTitle}</h3>
            {challenge.goals.map((g) => (
              <div className="goal" key={g.n}>
                <span className="goal__num">{g.n}</span>
                <div>
                  <h4>{g.title}</h4>
                  <p>{g.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section">
        <SectionIntro eyebrow={flow.eyebrow} heading={flow.heading} description={flow.description} />
        <div className="qa-flow">
          <ol className="qa-steps">
            {flow.steps.map((s) => (
              <li key={s.n}>
                <span className="qa-steps__n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <figure className="qa-shot qa-shot--tall">
            <img src={flow.image.src} width={flow.image.w} height={flow.image.h} loading="lazy" alt={flow.image.alt} />
          </figure>
        </div>
      </section>

      <section className="cs-section cs-section--paper">
        <SectionIntro eyebrow={decisions.eyebrow} heading={decisions.heading} />
        <div className="qa-decisions">
          {decisions.items.map((it) => (
            <article className="qa-decision" key={it.eyebrow}>
              <p className="eyebrow">{it.eyebrow}</p>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cs-section">
        <SectionIntro eyebrow={gallery.eyebrow} heading={gallery.heading} description={gallery.description} />
        <div className={`qa-gallery qa-gallery--${Math.min(gallery.images.length, 2)}`}>
          {gallery.images.map((img) => (
            <figure className="qa-shot" key={img.src}>
              <img src={img.src} width={img.w} height={img.h} loading="lazy" alt={img.alt} />
            </figure>
          ))}
        </div>
      </section>

      <section className="cs-section cs-section--dark qa-dark">
        <SectionIntro
          tone="dark"
          eyebrow={implementation.eyebrow}
          heading={implementation.heading}
          description={implementation.description}
        />
        <div className="impl">
          <div className="code-card">
            <p className="code-card__path">{implementation.path}</p>
            <pre className="code-card__tree">{implementation.tree.join('\n')}</pre>
            <TagList tone="dark" tags={implementation.stack} />
          </div>
          <div className="priorities">
            {implementation.priorities.map((p) => (
              <div key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="next-step">
          <h3>{implementation.next.title}</h3>
          <p>{implementation.next.text}</p>
        </div>
      </section>
    </div>
  );
}
