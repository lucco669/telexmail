import { PageLink as Link } from '@/components/PageNavigation';
import { features } from '@/lib/content';
import { pages } from '@/lib/pages';
import s from './Features.module.css';

export function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">
            <b>01</b> · Why Telex
          </p>
          <h2 className="h2">Built like a tool.</h2>
          <p className="lead">
            Reply from the message preview, search across accounts and keep the searches you repeat beside your folders.
            The spam filter learns from the mail you keep and the mail you mark as spam.
          </p>
          <p className={s.links}>
            <Link className="more" href={pages.features.path}>
              All features, with screenshots
            </Link>
            <Link className="more" href={pages.about.path}>
              Why it’s built this way
            </Link>
            <Link className="more" href={pages.offlineSearch.path}>
              Search and archive mail offline
            </Link>
          </p>
        </header>
        <ol className={s.grid}>
          {features.map((f, i) => (
            <li key={f.title} className={s.item}>
              <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={s.title}>{f.title}</h3>
              <p className={s.text}>{f.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
