import { PageLink as Link } from '@/components/PageNavigation';
import type { Question } from '@/lib/content';
import { hero, screens } from '@/lib/content';
import { pages, type PageInfo } from '@/lib/pages';
import { Shot } from './Shot';
import { WindowFrame } from './WindowFrame';
import s from './Guide.module.css';

// The pieces of the guide pages (Telex for Windows and Linux, coming from Outlook or Thunderbird):
// a section with a heading, what works and what doesn't, a table of keys, questions and links on.

const screenById = Object.fromEntries([hero, ...screens].map((x) => [x.id, x]));
const SHOT_SIZES = '(max-width: 960px) calc(100vw - 32px), 560px';

/** One part of a guide: a heading, its text and, beside it on wide screens, a screenshot. */
export function GuideSection({
  id,
  title,
  shot,
  children,
}: {
  id: string;
  title: string;
  /** A screenshot id from lib/content.ts, shown beside the text. */
  shot?: string;
  children: React.ReactNode;
}) {
  const screen = shot ? screenById[shot] : null;
  return (
    <section id={id} className={`container ${s.section}${screen ? ` ${s.withShot}` : ''}`} aria-labelledby={`${id}-h`}>
      <div className={`prose ${s.text}`}>
        <h2 id={`${id}-h`} className={s.h2}>
          {title}
        </h2>
        {children}
      </div>
      {screen && (
        <figure className={s.shot}>
          <WindowFrame title={screen.title}>
            <Shot id={screen.id} alt={`Telex: ${screen.caption}`} sizes={SHOT_SIZES} />
          </WindowFrame>
          <figcaption>{screen.caption}</figcaption>
        </figure>
      )}
    </section>
  );
}

export type Check = { ok: boolean; title: string; text: React.ReactNode };

/** What comes along (or works) and what doesn't, each with a short reason. */
export function Checks({ items, label }: { items: Check[]; label: string }) {
  return (
    <ul className={s.checks} aria-label={label}>
      {items.map((c) => (
        <li key={c.title} className={c.ok ? s.ok : s.no}>
          <span className={s.mark} aria-hidden="true">
            {c.ok ? '✓' : '–'}
          </span>
          <div>
            <h3>
              <span className="visually-hidden">{c.ok ? 'Yes: ' : 'Not yet: '}</span>
              {c.title}
            </h3>
            <p>{c.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Keys of another program beside Telex's. Each key is written as on the keycaps, "+" between. */
export function KeyMap({ from, rows }: { from: string; rows: [string, string, string][] }) {
  const keys = (combo: string) =>
    combo.split(' / ').map((alt, i) => (
      <span key={alt} className={s.combo}>
        {i > 0 && <span className={s.or}>or</span>}
        {alt.split('+').map((k, j) => (
          <span key={k + j}>
            {j > 0 && '+'}
            <kbd className="kbd">{k}</kbd>
          </span>
        ))}
      </span>
    ));
  return (
    <div className={s.tableWrap}>
      <table className={s.keys}>
        <thead>
          <tr>
            <th scope="col">To</th>
            <th scope="col">In {from}</th>
            <th scope="col">In Telex</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([action, theirs, ours]) => (
            <tr key={action}>
              <th scope="row">{action}</th>
              <td>{keys(theirs)}</td>
              <td>{keys(ours)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The page's own questions. Pass the same list to faqLd for the structured data. */
export function GuideFaq({ items, title = 'Questions' }: { items: Question[]; title?: string }) {
  return (
    <section className={`container ${s.section}`} aria-labelledby="questions-h">
      <h2 id="questions-h" className={s.h2}>
        {title}
      </h2>
      <dl className={s.faq}>
        {items.map((q) => (
          <div key={q.q}>
            <dt>{q.q}</dt>
            <dd>{q.a}</dd>
          </div>
        ))}
      </dl>
      <p className={s.more}>
        More in the <Link href={pages.faq.path}>questions and answers</Link>.
      </p>
    </section>
  );
}

const guides: PageInfo[] = [pages.windows, pages.linux, pages.outlook, pages.thunderbird];

/** Links to the other guides and the pages that back them up. */
export function RelatedGuides({ current }: { current: PageInfo }) {
  const items = [...guides.filter((g) => g.path !== current.path), pages.performance, pages.features];
  return (
    <nav className={`container ${s.related}`} aria-labelledby="related-h">
      <h2 id="related-h" className={s.relatedTitle}>
        Read next
      </h2>
      <ul>
        {items.map((p) => (
          <li key={p.path}>
            <Link href={p.path}>
              <b>{p.label}</b>
              <span>{p.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
