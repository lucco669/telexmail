import { PageLink as Link } from '@/components/PageNavigation';
import { CtaBand } from '@/components/CtaBand';
import { Checks, GuideFaq, GuideSection, KeyMap, RelatedGuides } from '@/components/Guide';
import { PageHeader } from '@/components/PageHeader';
import type { Question } from '@/lib/content';
import { pages } from '@/lib/pages';
import { faqLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.outlook);

const questions: Question[] = [
  {
    q: 'Can I use Telex with my Outlook.com or Microsoft 365 account?',
    a: 'Not yet. Outlook.com, Hotmail, Live and Microsoft 365 let other mail programs in only with Microsoft sign-in (OAuth2), which Telex does not have yet. It is the next step on the roadmap. Until then you can still bring the mail in your .pst files into folders on your PC.',
  },
  {
    q: 'How do I import a .pst file into Telex?',
    a: 'Open Settings › Import and export. Telex lists the .pst files Outlook uses and those in the usual folders; for another one, choose Open and pick it. Tick the folders you want and Telex copies their mail into folders on your PC with the same names. The .pst is only read, never changed.',
  },
  {
    q: 'Does Telex import Outlook contacts?',
    a: 'Yes. The Contacts folders of a .pst become Telex’s address book: names, email addresses, phone, organization and notes. Contact groups (distribution lists) are not read yet, and only SMTP addresses come along, not Exchange X.500 names.',
  },
  {
    q: 'What happens to my Outlook rules and calendar?',
    a: 'They stay in Outlook. Telex does not read Outlook’s rules, so you make them again in Telex’s rule editor, where Preview shows what each one would match before you save it. Telex has no calendar: invitations show as a card in the message, and Accept, Maybe and Decline answer the organizer.',
  },
  {
    q: 'Is the .ost file imported?',
    a: 'No. An .ost is Outlook’s offline copy of mail that lives on a server. Telex downloads that mail from the server itself when you add the account, so nothing is copied twice.',
  },
  {
    q: 'Is Telex made by Microsoft, or connected to telex machines?',
    a: 'Neither. Telex is an independent email client for Windows and Linux, not affiliated with Microsoft. Its name comes from telex, the network of teleprinters that carried typed messages before email; the history page tells that story.',
  },
];

export default function OutlookPage() {
  return (
    <>
      <PageHeader
        page={pages.outlook}
        title="Coming from Outlook."
        lead="Telex is a fast, free email client for Windows and Linux. If you use classic Outlook with IMAP or POP3 mail, Telex finds it on your PC and brings your accounts, your .pst mail and your contacts along, without changing anything in Outlook."
        extraLd={[faqLd(questions)]}
      >
        <Link href={pages.download.path} className="btn btn-primary">
          Download Telex
        </Link>
        <a href="#first" className="btn">
          Check your account first
        </a>
      </PageHeader>

      <GuideSection id="first" title="First, which account do you have?">
        <p>
          Whether Telex can take over depends on how your mail reaches Outlook. This is the one limit to know before
          you start:
        </p>
        <Checks
          label="Accounts Telex can and can't use"
          items={[
            {
              ok: true,
              title: 'IMAP accounts: your own domain, hosting, Gmail, iCloud, Yahoo and others',
              text: 'Telex reads their servers from Outlook’s profile, you type the password once, and the mail is downloaded from the server again. Gmail, iCloud and Yahoo need an app password, and Telex says so.',
            },
            {
              ok: true,
              title: 'Mail kept in .pst files',
              text: 'Archives, old POP3 mail and anything else in a personal folders file comes into folders on your PC, with attachments, pictures, read state and flags.',
            },
            {
              ok: false,
              title: 'Outlook.com, Hotmail, Live and Microsoft 365',
              text: 'Microsoft accepts only its own sign-in (OAuth2) from other mail programs. Telex doesn’t have it yet; it is the next step on the roadmap. Exchange accounts aren’t supported either.',
            },
            {
              ok: false,
              title: 'POP3 accounts set up in Outlook',
              text: 'Which messages Outlook already downloaded is recorded inside its data file, so Telex would fetch them all again. Their mail in the .pst still comes along; add the account in Telex yourself to receive new mail.',
            },
          ]}
        />
        <p>
          Not sure? The account list in Outlook’s File › Account Settings shows each account’s type. Which providers
          work, and which want an app password, is listed on the <Link href={pages.download.path}>download page</Link>.
        </p>
      </GuideSection>

      <GuideSection id="move" title="Moving in, step by step" shot="local">
        <ol>
          <li>
            <Link href={pages.download.path}>Install Telex</Link>. On the first start it looks for Outlook and
            Thunderbird on your PC and offers to bring them in. Later, it is in Settings › Import and export.
          </li>
          <li>
            Tick what should come: the IMAP accounts from Outlook’s profiles, the folders of each .pst file (Trash and
            Junk start unticked), and its Contacts folders.
          </li>
          <li>
            Type each account’s password. Outlook keeps passwords where Telex can’t and shouldn’t read them; Telex logs
            in once to check and saves the password in Windows Credential Manager.
          </li>
          <li>
            Telex downloads server mail from the server, newest first, and copies .pst mail into folders on your PC.
            A 614 MB .pst with 1,903 messages took about seven seconds in testing.
          </li>
        </ol>
        <p>
          Nothing in Outlook changes, so you can keep both for a while. Moving in twice brings nothing twice: messages
          already there are recognized by their Message-ID. A single message saved from Outlook as a{' '}
          <code>.msg</code> file can be dropped on a folder too.
        </p>
      </GuideSection>

      <GuideSection id="same" title="What will feel familiar">
        <p>
          Many things you rely on in Outlook are there, often a key away: undo send for a few seconds after Send,
          send later (in an hour, tomorrow morning, Monday or a time you pick), signatures with a logo, several
          identities per account, S/MIME signing and encryption with your .pfx certificate, calendar invitations you
          can accept or decline, an address book with groups, rules, and printing or saving a message as PDF.
        </p>
        <p>
          What is different is the pace. Lists are dense, every common action has one key, and search runs on your
          PC, so it works offline and answers in well under a second across 100,000 messages (see{' '}
          <Link href={pages.performance.path}>how that was measured</Link>). Outlook’s keys, beside Telex’s:
        </p>
        <KeyMap
          from="Outlook"
          rows={[
            ['Reply', 'Ctrl+R', 'R'],
            ['Reply to all', 'Ctrl+Shift+R', 'Shift+R'],
            ['Forward', 'Ctrl+F', 'Shift+F'],
            ['New message', 'Ctrl+N', 'N'],
            ['Send', 'Ctrl+Enter / Alt+S', 'Ctrl+Enter'],
            ['Mark as read or unread', 'Ctrl+Q / Ctrl+U', 'U'],
            ['Flag', 'Insert', 'F'],
            ['Delete', 'Delete', 'Del'],
            ['Move to a folder', 'Ctrl+Shift+V', 'M'],
            ['Go to a folder', 'Ctrl+Y', 'G'],
            ['Search', 'Ctrl+E', '/'],
            ['Address book', 'Ctrl+Shift+B', 'B'],
            ['Undo', 'Ctrl+Z', 'Z'],
          ]}
        />
        <p>
          Every key is on the <Link href={pages.keyboard.path}>keyboard page</Link>, and the{' '}
          <Link href={pages.demo.path}>live demo</Link> lets you try them before you install anything.
        </p>
      </GuideSection>

      <GuideSection id="different" title="What you give up, for now">
        <ul>
          <li>Outlook.com and Microsoft 365 accounts, until Microsoft sign-in lands.</li>
          <li>A calendar, tasks and notes: Telex is mail only.</li>
          <li>Outlook’s rules, contact groups and categories don’t come along; tags and rules are made again.</li>
          <li>The Windows installer isn’t code-signed yet, so SmartScreen asks before it runs.</li>
        </ul>
        <p>
          What is planned, and in what order, is on the <Link href={pages.roadmap.path}>roadmap</Link>. Curious why it
          is built this way? <Link href={pages.about.path}>About Telex</Link>.
        </p>
      </GuideSection>

      <GuideFaq items={questions} />
      <RelatedGuides current={pages.outlook} />
      <CtaBand title="Bring your Outlook mail to Telex." secondary={pages.windows} />
    </>
  );
}
