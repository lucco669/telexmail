import { PageLink as Link } from '@/components/PageNavigation';
import { CtaBand } from '@/components/CtaBand';
import { Checks, GuideFaq, GuideSection, KeyMap, RelatedGuides } from '@/components/Guide';
import { PageHeader } from '@/components/PageHeader';
import type { Question } from '@/lib/content';
import { pages } from '@/lib/pages';
import { mib, performance, ramSavedPercent } from '@/lib/performance';
import { faqLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.thunderbird);

const questions: Question[] = [
  {
    q: 'Does moving to Telex change my Thunderbird profile?',
    a: 'No. Telex only reads the profile: prefs.js, the mail folders, msgFilterRules.dat and the address books. Thunderbird keeps working as before, so you can try Telex side by side and go back at any time.',
  },
  {
    q: 'My Gmail account in Thunderbird signs in with Google. Can it come along?',
    a: 'Not as it is: Telex doesn’t have Google or Microsoft sign-in (OAuth2) yet, so such accounts are listed with that reason. Gmail works in Telex with an app password; add it yourself and its mail comes down from Google. Outlook.com and Microsoft 365 accounts have to wait for Microsoft sign-in, the next roadmap step.',
  },
  {
    q: 'Will my POP3 mail be downloaded again?',
    a: 'When Thunderbird’s popstate.dat is available, Telex can use its UIDLs to recognize mail that account already fetched. Local POP3 mail comes from the profile. Check the imported account’s leave-on-server setting before running both clients against it.',
  },
  {
    q: 'Which Thunderbird filters become Telex rules?',
    a: 'Filters on sender, recipients, subject, body, tags and the other conditions Telex has become rules with the same name and order. Their moves, Mark read, Mark flagged, adding or removing a tag, Delete and Stop come along. Other actions, such as copying, forwarding or replying with a template, are listed with Thunderbird’s own word for them; Telex’s rule editor can do those, so you add them by hand.',
  },
  {
    q: 'Does it work with Betterbird, SeaMonkey or Postbox?',
    a: 'Yes. Telex finds their profiles the same way as Thunderbird’s, on Windows and on Linux (including Thunderbird from Snap or Flatpak), and brings the same things along.',
  },
  {
    q: 'What does Thunderbird have that Telex doesn’t?',
    a: 'A calendar and tasks, chat, RSS and newsgroups, add-ons, a Mac version, sign-in with Google and Microsoft, and an open-source license. Telex is mail only, for Windows and Linux, free to use but not open source.',
  },
];

export default function ThunderbirdPage() {
  const ram = performance.resources.privateRamMiB.median;
  const thunderbird = performance.comparisons.find((c) => c.application === 'Thunderbird');
  return (
    <>
      <PageHeader
        page={pages.thunderbird}
        title="A Thunderbird alternative for mail and local folders."
        lead="Try Telex alongside Thunderbird on Windows or Linux. Copy your Local Folders and supported filters, then see how the smaller interface and keyboard shortcuts feel with your own mail."
        extraLd={[faqLd(questions)]}
      >
        <Link href={pages.download.path} className="btn btn-primary">
          Download Telex
        </Link>
        <Link href={pages.demo.path} className="btn">
          Try it in your browser
        </Link>
      </PageHeader>

      <GuideSection id="what" title="What comes along" shot="rule-preview">
        <Checks
          label="What Telex brings from Thunderbird"
          items={[
            {
              ok: true,
              title: 'IMAP and POP3 accounts',
              text: 'Servers, ports and security, the outgoing server, and what each POP3 account leaves on the server. You type each password once; Telex never reads Thunderbird’s saved passwords.',
            },
            {
              ok: true,
              title: 'Identities and signatures',
              text: 'Every identity with its name, address and signature. HTML signatures stay HTML, with their formatting.',
            },
            {
              ok: true,
              title: 'Local Folders and POP3 mail',
              text: 'mbox or Maildir, with their subfolders, into folders of the same names. Messages Thunderbird deleted but hadn’t compacted stay out; read state and flags come along.',
            },
            {
              ok: true,
              title: 'Filters as rules',
              text: 'Supported filters keep their names and order. Telex reports skipped conditions or actions. Review folder destinations and run Preview before relying on an imported rule.',
            },
            {
              ok: true,
              title: 'Tags, with their colors',
              text: 'Thunderbird’s tags are IMAP keywords, and Telex uses the same ones, so a message tagged in one program shows the tag in the other.',
            },
            {
              ok: true,
              title: 'Address books',
              text: 'Personal address books with their mailing lists. Collected Addresses is offered too, unticked.',
            },
            {
              ok: false,
              title: 'Accounts that sign in with Google or Microsoft',
              text: 'They are listed with the reason. Add Gmail with an app password instead; Outlook.com and Microsoft 365 wait for Microsoft sign-in.',
            },
            {
              ok: false,
              title: 'Calendars, chat, feeds and add-ons',
              text: 'Telex is mail only. Calendar invitations show as a card you can answer, but events aren’t kept.',
            },
          ]}
        />
        <p>
          Telex downloads IMAP mail from the server and copies Local Folders from your profile. Keep the
          Thunderbird profile until you have checked both parts of the import.
        </p>
      </GuideSection>

      <GuideSection id="how" title="Moving in, step by step">
        <ol>
          <li>
            <Link href={pages.download.path}>Install Telex</Link> on Windows or Linux. On the first start it finds
            Thunderbird, Betterbird, SeaMonkey and Postbox profiles (from <code>profiles.ini</code>) and offers to
            bring one in. Later, it is in Settings › Import and export.
          </li>
          <li>Tick the accounts, folders, filters and address books you want. Trash and Junk start unticked.</li>
          <li>Type each selected account’s password. Telex checks the login before it saves the account.</li>
          <li>
            Tags come before the mail, so messages keep theirs. A report lists what came, what was already there and
            anything left out, with the reason.
          </li>
        </ol>
      </GuideSection>

      <GuideSection id="check" title="Check a folder, a filter and an account">
        <p>
          Start with a Local Folder whose contents you know. Open an old message with an attachment, then
          check an address book entry and one tagged message. A folder that exists only in Thunderbird’s
          profile will not reappear by signing in to the mail server.
        </p>
        <p>
          Compare the import report with the filters you use every day. For a rule that moves incoming mail,
          confirm its destination and preview its matches against the folder it should handle. If both clients
          are still running, keep automatic filing in one place while you test.
        </p>
        <p>
          Send and receive a test message before relying on Telex for a live account. Finish by opening an
          imported message offline, or follow the{' '}
          <Link href={pages.offlineSearch.path}>guide to offline search and local archives</Link> if your
          older server mail is still missing.
        </p>
      </GuideSection>

      <GuideSection id="lighter" title="Lighter on your PC" shot="filter">
        <p>
          Thunderbird and Telex were measured on the same Windows 11 PC with the same 100,000 messages, both idle
          and offline. {thunderbird ? <>Thunderbird {thunderbird.version} used {mib(thunderbird.resources.privateRamMiB.median)} of private memory; </> : null}
          Telex used {mib(ram)}
          {ramSavedPercent ? <>, {ramSavedPercent}% less</> : null}. Search across all of it answered in about a
          fifth of a second. The <Link href={pages.performance.path}>performance page</Link> has the method and the
          raw figures, so you can repeat it.
        </p>
        <p>
          The list is denser too: 20-pixel rows by default, a condensed face for senders and subjects, and mono for
          dates and sizes. Comfortable and Spacious are a click away if you prefer more room.
        </p>
      </GuideSection>

      <GuideSection id="keys" title="Thunderbird’s keys, and Telex’s">
        <p>
          Most of Telex’s keys are single letters, with no Ctrl to hold. Space reads on: it pages through the message,
          then goes to the next unread one.
        </p>
        <KeyMap
          from="Thunderbird"
          rows={[
            ['Reply', 'Ctrl+R', 'R'],
            ['Reply to all', 'Ctrl+Shift+R', 'Shift+R'],
            ['Forward', 'Ctrl+L', 'Shift+F'],
            ['New message', 'Ctrl+N', 'N'],
            ['Send', 'Ctrl+Enter', 'Ctrl+Enter'],
            ['Mark as read or unread', 'M', 'U'],
            ['Star or flag', 'S', 'F'],
            ['Next unread message', 'N', 'Space'],
            ['Toggle a tag', '1 / 2 / 3', '1 / 2 / 3'],
            ['Delete', 'Delete', 'Del'],
            ['Quick filter', 'Ctrl+Shift+K', '/'],
            ['Undo', 'Ctrl+Z', 'Z'],
          ]}
        />
        <p>
          Every key, with a printable cheat sheet, is on the <Link href={pages.keyboard.path}>keyboard page</Link>.
        </p>
      </GuideSection>

      <GuideFaq items={questions} />
      <RelatedGuides current={pages.thunderbird} />
      <CtaBand title="Bring your Thunderbird mail to Telex." secondary={pages.performance} />
    </>
  );
}
