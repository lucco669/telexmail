import { PageLink as Link } from '@/components/PageNavigation';
import { CtaBand } from '@/components/CtaBand';
import { Checks, GuideFaq, GuideSection, RelatedGuides } from '@/components/Guide';
import { PageHeader } from '@/components/PageHeader';
import type { Question } from '@/lib/content';
import { pages } from '@/lib/pages';
import { mib, performance, ramSavedPercent, seconds } from '@/lib/performance';
import { getLatestRelease, megabytes } from '@/lib/release';
import { faqLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.windows);

const questions: Question[] = [
  {
    q: 'Is Telex really free on Windows?',
    a: 'Yes. Telex is free for personal and business use on any number of PCs, with no account, no ads and no paid tier. It is not open source: the code is public to read, but all rights are reserved.',
  },
  {
    q: 'Which Windows versions does Telex run on?',
    a: 'Windows 10 and Windows 11, 64-bit. Telex draws its window with Microsoft Edge WebView2, which Windows 11 already has; on Windows 10 the installer fetches it if it is missing. There is no 32-bit or ARM build yet, and Windows 7 and 8 are not supported.',
  },
  {
    q: 'Why does SmartScreen warn about the installer?',
    a: 'Windows cannot identify the publisher of the unsigned installer. Get the file from the official release, compare its SHA-256 with the published checksum and verify the GitHub build attestation if you need to establish who built it. On a managed PC, follow your organization’s installation policy.',
  },
  {
    q: 'Does it work with Gmail and Outlook.com on Windows?',
    a: 'Gmail and Google Workspace work when the account allows app passwords. Outlook.com, Hotmail and Microsoft 365 require Microsoft sign-in, which is on the roadmap. For other providers, check that they allow password or app-password access to IMAP or POP3 and SMTP.',
  },
  {
    q: 'Where does Telex keep my mail on Windows?',
    a: 'In one file, %APPDATA%\\app.telexmail.desktop\\telex.db, with settings.json beside it. Passwords are stored in Windows Credential Manager, not in that file. Settings › Backups copies the mail base to a folder you choose, by hand or every day or week.',
  },
  {
    q: 'Can Telex replace the Mail app that came with Windows?',
    a: 'For IMAP and POP3 accounts, yes: Telex downloads and stores your mail, searches it offline and sends over SMTP. It has no calendar of its own; calendar invitations show as a card you can accept or decline. Accounts that only allow Microsoft sign-in have to wait for the next roadmap step.',
  },
];

export default async function WindowsPage() {
  const release = await getLatestRelease();
  const installer = release?.exe ?? release?.msi;
  const ram = performance.resources.privateRamMiB.median;
  return (
    <>
      <PageHeader
        page={pages.windows}
        title="Free email client for Windows 10 and 11."
        lead="Use Telex with a personal or hosted IMAP or POP3 mailbox on a 64-bit PC. It keeps downloaded mail searchable offline and puts reply, move and flag within a keystroke. Check how your provider signs in before you install."
        extraLd={[faqLd(questions)]}
      >
        <Link href={pages.download.path} className="btn btn-primary">
          Download for Windows{installer ? ` (${megabytes(installer.size)})` : ''}
        </Link>
        <Link href={pages.demo.path} className="btn">
          Try it in your browser
        </Link>
      </PageHeader>

      <GuideSection id="why" title="What Telex uses on Windows" shot="preview-actions">
        <p>
          Telex is written in Rust and draws its window with WebView2, the browser engine Windows already ships. There
          is no Electron and no bundled browser, so the installer stays small
          {installer ? <> (version {release?.version}: {megabytes(installer.size)})</> : null} and the app starts quickly.
        </p>
        <p>
          On one Windows 11 PC with 100,000 messages in its mail base, the inbox was ready in{' '}
          {seconds(performance.warmStartupMs.median)} on a repeat start, and the whole app used {mib(ram)} of private
          memory while idle
          {ramSavedPercent ? <>, {ramSavedPercent}% less than Thunderbird with the same mail</> : null}. The{' '}
          <Link href={pages.performance.path}>performance page</Link> shows the method and every figure, so you can
          measure it on your own PC.
        </p>
        <p>
          It behaves like a Windows program: a tray icon with the unread count, the count on the taskbar button,
          notifications for new mail while the window is in the background, an option to start when you sign in, and
          files dragged in from Explorer or messages dragged out to it as <code>.eml</code> files.
        </p>
      </GuideSection>

      <GuideSection id="account-fit" title="Will it work with my account?">
        <p>
          If you read the same inbox on a phone or in webmail, choose IMAP. Telex downloads a searchable copy
          and syncs actions like reading and moving messages with the server. If you already use POP3, check
          how long your current client leaves messages on the server before adding the account to a second app.
        </p>
        <p>
          For Gmail, check that your Google account offers <a href="https://support.google.com/accounts/answer/185833">app passwords</a>.
          Turn on 2-Step Verification and enter the generated app password in Telex. Some work or school accounts
          block those passwords, and Google’s Advanced Protection disables them. If work mail requires Microsoft
          sign-in, keep your current client for that account.
        </p>
        <p>
          Start with one inbox. Send a test message, check where it lands in Sent and try finding it offline.
          The <Link href={pages.offlineSearch.path}>offline search guide</Link> shows how to fetch older mail
          before you take the PC away from the network.
        </p>
      </GuideSection>

      <GuideSection id="mail" title="What it does with your mail">
        <Checks
          label="What Telex does on Windows"
          items={[
            {
              ok: true,
              title: 'IMAP and POP3 accounts, several in one window',
              text: 'Two-way IMAP sync, with near-immediate Inbox arrivals on servers that support IDLE. POP3 downloads into folders on this PC. Telex tries to find your server settings and tests the login before saving the account.',
            },
            {
              ok: true,
              title: 'Offline search across all mail',
              text: 'Every downloaded message is stored in full and indexed in SQLite, so sender, subject and full-text search work without a connection, with operators such as from:, has:file and after:.',
            },
            {
              ok: true,
              title: 'Rules you can preview',
              text: 'Conditions on senders, headers, attachments, patterns, age and size; actions that move, flag, tag, copy, forward or reply. Preview shows what a rule would match before it changes anything.',
            },
            {
              ok: true,
              title: 'A spam filter that learns on your PC',
              text: 'It learns from your Spam folder and the mail you keep, explains every move, and checks new mail for scam warning signs without uploading anything.',
            },
            {
              ok: true,
              title: 'Signed and encrypted mail',
              text: 'OpenPGP and S/MIME, read and written. S/MIME certificates are checked against the authorities Windows trusts, without fetching anything.',
            },
            {
              ok: true,
              title: 'Writing that stays out of the way',
              text: 'HTML or plain text, signatures with a logo, undo send, send later, spelling with Windows’ own dictionaries, and a warning before a message is too big for your server.',
            },
            {
              ok: false,
              title: 'Outlook.com, Hotmail and Microsoft 365',
              text: 'These accept only Microsoft sign-in (OAuth2), which isn’t built yet. It is the next step on the roadmap, together with signing in with Google.',
            },
            {
              ok: false,
              title: 'A calendar, a signed installer, ARM and 32-bit builds',
              text: 'Telex is mail only: invitations show as a card you can answer, but there is no calendar view. The installer isn’t code-signed yet, and builds are 64-bit x86 only.',
            },
          ]}
        />
        <p>
          Every feature, with screenshots, is on the <Link href={pages.features.path}>features page</Link>. Which
          providers need an app password is on the <Link href={pages.download.path}>download page</Link>.
        </p>
      </GuideSection>

      <GuideSection id="keyboard" title="Quick through the inbox" shot="select">
        <p>
          Mail is faster with one key per action. R replies, Shift+R replies to all, Del moves to Trash and Z takes it
          back, M moves the selection to a folder you type part of, and Space reads on: it pages through the message,
          then goes to the next unread one, and after the last, to the next folder with unread mail.
        </p>
        <p>
          Rows are 20 pixels by default, so a laptop screen shows a long list without scrolling. Prefer more room?
          Settings › Appearance has four spacings, fourteen themes that meet WCAG 2.2 contrast, six fonts and text up to
          200%. The <Link href={pages.keyboard.path}>keyboard page</Link> lists every key and prints a cheat sheet.
        </p>
      </GuideSection>

      <GuideSection id="install" title="Install and connect your first mailbox">
        <ol>
          <li>
            <Link href={pages.download.path}>Download the EXE installer</Link> for a 64-bit Intel or AMD PC.
            Choose the MSI if that is what your deployment tools use.
          </li>
          <li>
            The installer is unsigned. Use the <Link href={`${pages.download.path}#verify`}>release verification steps</Link>{' '}
            before running it, and follow your IT policy on managed machines.
          </li>
          <li>
            Enter your name, address and password. Telex finds the IMAP and SMTP servers itself and tells you when a
            provider such as Gmail wants an app password.
          </li>
          <li>
            To bring old mail along, follow the <Link href={pages.thunderbird.path}>Thunderbird import guide</Link> or
            the <Link href={pages.outlook.path}>classic Outlook and PST guide</Link>. Each shows which settings and
            data Telex can copy.
          </li>
        </ol>
        <p>
          Telex asks whether to check for updates. The <Link href={pages.privacy.path}>privacy page</Link> explains
          those checks and the connections Telex makes to your mail provider.
        </p>
      </GuideSection>

      <GuideFaq items={questions} />
      <RelatedGuides current={pages.windows} />
      <CtaBand title="Try Telex on your Windows PC." secondary={pages.performance} />
    </>
  );
}
