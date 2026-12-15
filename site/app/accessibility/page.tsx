import Image from 'next/image';
import { PageLink as Link } from '@/components/PageNavigation';
import { CtaBand } from '@/components/CtaBand';
import { PageHeader } from '@/components/PageHeader';
import { pages } from '@/lib/pages';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
// Measured from ui/themes.css by scripts/check-contrast.mjs (`npm run themes` writes this file).
import data from '@/lib/themes.json';
import { ThemeMeasurements } from './theme-measurements';
import s from './page.module.css';

export const metadata = pageMetadata(pages.accessibility);

const about: Record<string, { name: string; note: string; alt: string }> = {
  light: {
    name: 'Light', note: 'The default when Windows is light. Cool greys, a blue accent.',
    alt: 'Inbox with a white reading pane, a pale gray sidebar and a deep blue selected row.',
  },
  dark: {
    name: 'Dark', note: 'The default when Windows is dark. Soft on the eyes at night.',
    alt: 'Inbox with charcoal panels, light text and a pale blue selected row.',
  },
  paper: {
    name: 'Paper', note: 'Teleprinter paper and petrol ink, with a brick-red flag. Selected rows look highlighted.',
    alt: 'Inbox with an ivory reading pane, a beige sidebar and a deep blue-green selected row.',
  },
  sepia: {
    name: 'Sepia', note: 'Warm paper tones with brown ink.',
    alt: 'Inbox with a cream reading pane, brown text and a dark brown selected row.',
  },
  heather: {
    name: 'Heather', note: 'Lavender greys, a violet accent and a raspberry flag.',
    alt: 'Inbox with a lavender sidebar and message header, a violet selected row and a raspberry flag on the open message.',
  },
  'solar-light': {
    name: 'Solar light', note: 'A light palette with warm surfaces and restrained accents.',
    alt: 'Inbox with a warm cream reading pane, a beige sidebar and a dark blue selected row.',
  },
  classic: {
    name: 'Classic', note: 'A familiar grey interface with a blue selection.',
    alt: 'Inbox with a warm gray toolbar and sidebar, a white reading pane and a deep blue selected row.',
  },
  fjord: {
    name: 'Fjord', note: 'A deep blue-slate night with frost-cyan accents and an amber flag.',
    alt: 'Inbox with dark blue panels, a cyan selected row and an amber flag on the open message.',
  },
  'solar-dark': {
    name: 'Solar dark', note: 'A dark palette with blue-green surfaces.',
    alt: 'Inbox with deep teal panels, cool gray text and a pale blue selected row.',
  },
  graphite: {
    name: 'Graphite', note: 'Neutral dark greys for a quiet workspace.',
    alt: 'Inbox with charcoal panels and amber accents on the selected row and unread counts.',
  },
  phosphor: {
    name: 'Phosphor', note: 'A green phosphor terminal screen, with an amber flag.',
    alt: 'Inbox with near-black panels, green text and a bright green selected row.',
  },
  oled: {
    name: 'OLED', note: 'Black surfaces with bright text and accents.',
    alt: 'Inbox with black panels, light text and a bright blue selected row.',
  },
  'contrast-light': {
    name: 'High contrast light', note: 'Black on white. Every text at 7:1 or more, borders you can’t miss.',
    alt: 'Inbox with dark text and visible borders on white, with a dark blue selected row.',
  },
  'contrast-dark': {
    name: 'High contrast dark', note: 'White on black. Every text at 7:1 or more, borders you can’t miss.',
    alt: 'Inbox with bright text and visible borders on black, with a pale blue selected row.',
  },
};
const swatches = ['surface', 'panel', 'chrome', 'fg', 'muted', 'accent', 'sel', 'flag'];
const ratio = (r: number) => `${r.toFixed(2)}:1`;

const themes = data.themes;
const lowestText = Math.min(...themes.map((t) => t.minText));
const aaa = themes.filter((t) => t.level === 'AAA').length;

const beyond = [
  {
    title: 'Labels or larger controls',
    text: 'Five toolbar layouts in Settings › Appearance: Classic, Icons only, Large icons, Labels below and Text only. Keep visible names, put labels under larger icons, or use text alone. Search and Settings stay reachable in narrower windows.',
    link: { href: `${pages.features.path}#toolbar-layouts`, label: 'Toolbar layouts' },
  },
  {
    title: 'Six fonts to choose from',
    text: 'IBM Plex, the system font, Classic, Inter, Atkinson Hyperlegible and Source Sans. Font choice, text size, density and unread styling are separate settings, so you can tune the list for your reading needs.',
  },
  {
    title: 'Threads with keyboard controls',
    text: 'Optional thread rows show counts and expose their expanded state. In the list, → expands and ← collapses; Space reaches unread replies inside collapsed groups. The default is individual message rows.',
    link: { href: `${pages.features.path}#threads`, label: 'Optional threads' },
  },
  {
    title: 'Link destinations on focus',
    text: 'A focused message link reveals its destination just as hovering does. Shift+F10 or the menu key on a link copies its address, including in Spam where opening links remains blocked. Scam warning signs have written reasons.',
    link: { href: `${pages.features.path}#link-inspection`, label: 'Link inspection' },
  },
  {
    title: 'Every action on a key',
    text: 'Reading, replying, selecting, moving, filtering and the settings themselves work from the keyboard. Ctrl+, opens Settings; arrow keys move through its tabs and choices. Folder pickers and address suggestions are listboxes a screen reader can follow.',
    link: { href: pages.keyboard.path, label: 'All shortcuts' },
  },
  {
    title: 'A focus ring you can see',
    text: 'Two pixels in the theme’s accent color, at 3:1 or more against what surrounds it. Around main buttons it sits outside the button, so it never disappears into the button’s own color.',
  },
  {
    title: 'Text up to 200%',
    text: 'Settings › Appearance, or Ctrl+= and Ctrl+− (Ctrl+0 for normal). Everything grows together, and the layout reflows: at large sizes the folder pane turns into a menu.',
  },
  {
    title: 'Windows contrast themes',
    text: 'When a Windows contrast theme is on, Windows picks every color and Telex steps aside: the selection, the open folder and pressed choices take the system highlight, so they stay visible.',
  },
  {
    title: 'Less motion on request',
    text: 'If Windows is set to show fewer animations, nothing in Telex spins or slides.',
  },
  {
    title: 'Fields you can find',
    text: 'The border of every text field, menu and button is at least 3:1 against its background (WCAG 1.4.11), not the faint hairline many apps use.',
  },
  {
    title: 'Named for screen readers',
    text: 'Icon buttons have names, the settings use real tabs, radio buttons and dialogs, the list says how it is sorted, and the status bar and the message pane announce changes.',
  },
  {
    title: 'Nine languages',
    text: 'Telex follows the Windows display language, or the one you pick. The page’s language changes with it, so a screen reader reads with the right voice.',
  },
];

const gaps = [
  'Moving through the message list with the arrow keys isn’t announced row by row yet; the message pane reads out the message that opens.',
  'In a light theme HTML mail keeps its sender’s colors on white, so its contrast is the sender’s; dark themes turn its colors around to the theme. Press H for the plain text in your theme.',
  'Messages from the mail servers (errors, refusals) come through as the servers word them, usually in English.',
  'These are our own measurements and checks. Telex hasn’t had an outside accessibility audit yet.',
];

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader
        page={pages.accessibility}
        title="Readable in every theme."
        lead={`Fourteen themes, accent colors, six fonts and five toolbar layouts, in nine languages. Every theme meets WCAG 2.2 AA contrast, the ${aaa} high-contrast ones meet AAA, and a script measures every color pair whenever a color changes.`}
      >
        <dl className={s.stats}>
          <div>
            <dt>Themes</dt>
            <dd>{themes.length}</dd>
          </div>
          <div>
            <dt>Pairs measured in each</dt>
            <dd>{data.checked}</dd>
          </div>
          <div>
            <dt>Lowest text contrast</dt>
            <dd>{ratio(lowestText)}</dd>
          </div>
          <div>
            <dt>At level AAA</dt>
            <dd>{aaa}</dd>
          </div>
        </dl>
      </PageHeader>

      <section className={`container ${s.section}`} aria-labelledby="themes">
        <h2 id="themes" className={s.h2}>
          Fourteen themes
        </h2>
        <p className={s.intro}>
          Pick one in Settings › Appearance; each card there is drawn in its own colors. “Match Windows” switches between
          Light and Dark with the Windows setting.
        </p>
        <ul className={s.gallery}>
          {themes.map((t) => (
            <li key={t.id} className={s.card}>
              <Image
                src={`/screens/theme-${t.id}.webp`}
                alt={about[t.id]?.alt ?? `The Telex inbox in the ${t.id} theme.`}
                width={1280}
                height={800}
                sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1100px) 50vw, 380px"
                className={s.shot}
              />
              <div className={s.cardHead}>
                <h3>{about[t.id]?.name ?? t.id}</h3>
                <span className={t.level === 'AAA' ? `${s.level} ${s.aaa}` : s.level}>WCAG {t.level}</span>
              </div>
              <p className={s.note}>{about[t.id]?.note}</p>
              <ul className={s.swatches} aria-label="Main colors">
                {swatches.map((k) => {
                  const hex = (t.tokens as Record<string, string>)[k];
                  return (
                    <li key={k} title={`${k} ${hex}`}>
                      <span style={{ background: hex }} aria-hidden="true" />
                      <span className="visually-hidden">
                        {k} {hex}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className={s.measured}>
                Text ≥ {ratio(t.minText)} · icons and borders ≥ {ratio(t.minUi)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`container ${s.section}`} aria-labelledby="measured">
        <h2 id="measured" className={s.h2}>
          Measured, not eyeballed
        </h2>
        <div className={s.split}>
          <div className="prose">
            <p>
              Every color in Telex is a named token, and every theme sets all of them. For each theme a script works out
              the contrast of every text color on every background it can appear on, including a row under the pointer,
              the selected row and the open folder: {data.checked} pairs per theme.
            </p>
            <ul>
              <li>
                <strong>Text</strong> needs 4.5:1 for level AA (WCAG 1.4.3), 7:1 for AAA (1.4.6). That includes the
                quietest text: dates, sizes, addresses, hints.
              </li>
              <li>
                <strong>Icons, focus rings and field borders</strong> need 3:1 (1.4.11): the unread dot, the flag, the
                account dots and the outline of every field and button.
              </li>
            </ul>
            <p>
              It runs on every change to the code, and a color that misses its level stops the build. Run it yourself:{' '}
              <code>node scripts/check-contrast.mjs</code>, in the{' '}
              <a href={`https://github.com/${site.releasesRepo}/blob/main/scripts/check-contrast.mjs`}>Telex repository</a>.
            </p>
          </div>
          <div className={s.tableWrap}>
            <table className={s.table}>
              <caption className="visually-hidden">The lowest contrast in each theme</caption>
              <thead>
                <tr>
                  <th scope="col">Theme</th>
                  <th scope="col">Level</th>
                  <th scope="col">Lowest text</th>
                  <th scope="col">Lowest icon or border</th>
                </tr>
              </thead>
              <tbody>
                {themes.map((t) => (
                  <tr key={t.id}>
                    <th scope="row">{about[t.id]?.name ?? t.id}</th>
                    <td>{t.level}</td>
                    <td>{ratio(t.minText)}</td>
                    <td>{ratio(t.minUi)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className={s.details}>
          {themes.map((t) => (
            <ThemeMeasurements key={t.id} id={t.id} name={about[t.id]?.name ?? t.id} count={t.pairs.length} />
          ))}
        </div>
      </section>

      <section className={`container ${s.section}`} aria-labelledby="beyond">
        <h2 id="beyond" className={s.h2}>
          Beyond color
        </h2>
        <ul className={s.grid}>
          {beyond.map((b) => (
            <li key={b.title}>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
              {b.link && (
                <Link href={b.link.href} className="more">
                  {b.link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className={`container ${s.section}`} aria-labelledby="gaps">
        <div className={s.gaps}>
          <h2 id="gaps" className={s.gapsTitle}>
            Not there yet
          </h2>
          <ul>
            {gaps.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
          <p className={s.gapsMore}>
            Something in Telex hard to use with your setup? Write to <a href={`mailto:${site.contact}`}>{site.contact}</a>.
          </p>
        </div>
      </section>
      <CtaBand secondary={pages.keyboard} />
    </>
  );
}
