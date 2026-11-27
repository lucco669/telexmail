import { PageLink as Link } from '@/components/PageNavigation';
import { CtaBand } from '@/components/CtaBand';
import { Checks, GuideFaq, GuideSection, RelatedGuides } from '@/components/Guide';
import { PageHeader } from '@/components/PageHeader';
import type { Question } from '@/lib/content';
import { pages } from '@/lib/pages';
import { getLatestRelease, megabytes } from '@/lib/release';
import { appLd, faqLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.linux);

const questions: Question[] = [
  {
    q: 'Which Linux distributions does Telex run on?',
    a: 'Telex is built for 64-bit PCs with Ubuntu 22.04 or newer, or a distribution of the same age. The .deb package is for Debian, Ubuntu and their relatives such as Linux Mint and Pop!_OS. On other distributions, use the AppImage.',
  },
  {
    q: 'AppImage or .deb: which should I take?',
    a: 'The AppImage is one file that runs on most 64-bit distributions and updates itself when you say yes, like the Windows version. The .deb is smaller and installs like any package (sudo apt install ./telex.deb), but it does not update itself: a new version is a new .deb from the download page.',
  },
  {
    q: 'Is there a Flatpak, Snap or AUR package?',
    a: 'Not yet. Telex is released as an AppImage and a .deb, each with its SHA-256 sum. On Arch, Fedora or openSUSE the AppImage is the one to try.',
  },
  {
    q: 'Where are my mail and passwords kept on Linux?',
    a: 'Mail is in one SQLite file, ~/.local/share/app.telexmail.desktop/telex.db, with settings.json beside it. Passwords go to your keyring through the Secret Service: GNOME Keyring, or KWallet on KDE. Telex needs one of them to save passwords.',
  },
  {
    q: 'Does Telex show a tray icon on GNOME?',
    a: 'Telex uses an AppIndicator icon. KDE Plasma and Ubuntu’s desktop show it; plain GNOME needs the AppIndicator extension, and other desktops their indicator support. Where no indicator can load, Telex runs without a tray icon, and closing the window quits it.',
  },
  {
    q: 'Is Telex a terminal mail client like mutt?',
    a: 'No, Telex has a window, but it is driven from the keyboard like one: single keys for reply, move, flag and delete, Space to read on, / to search. If you used mutt or neomutt with Maildir, Telex can bring those folders in.',
  },
];

export default async function LinuxPage() {
  const release = await getLatestRelease();
  return (
    <>
      <PageHeader
        page={pages.linux}
        title="A fast email client for Linux."
        lead="Telex is a desktop email client for Linux that is dense, keyboard-first and local: mail stored in full on your disk, offline search, rules you can preview and a spam filter that learns on your PC. An AppImage that updates itself, or a .deb for Ubuntu and Debian."
        extraLd={[appLd(release), faqLd(questions)]}
      >
        <Link href={`${pages.download.path}#linux`} className="btn btn-primary">
          Download for Linux
          {release?.appimage ? ` (AppImage, ${megabytes(release.appimage.size)})` : ''}
        </Link>
        <Link href={pages.demo.path} className="btn">
          Try it in your browser
        </Link>
      </PageHeader>

      <GuideSection id="native" title="Native, small, and not Electron" shot="appearance">
        <p>
          Telex’s mail engine is written in Rust, and its window uses WebKitGTK, the web engine GNOME’s own apps use.
          No browser is bundled, so the download is small
          {release?.deb ? <> (the .deb of version {release.version} is {megabytes(release.deb.size)})</> : null} and the
          app starts quickly, even with a large mail base.
        </p>
        <p>
          It fits in with the desktop: passwords in GNOME Keyring or KWallet, an AppIndicator tray icon with the
          unread count, the count on the launcher where KDE and Ubuntu’s dock show one, notifications for new mail,
          and an XDG autostart entry when you ask it to start with your session. The interface follows your
          language from <code>LANGUAGE</code> and your locale, in nine languages.
        </p>
        <p>
          Spelling uses Hunspell: your distribution’s dictionaries, LibreOffice’s, or one Telex downloads when you
          ask (from a pinned commit, checked by SHA-256). Every language you tick is checked at once, so one message
          can mix them.
        </p>
      </GuideSection>

      <GuideSection id="works" title="What works on Linux">
        <Checks
          label="Telex on Linux"
          items={[
            {
              ok: true,
              title: 'The same Telex as on Windows',
              text: 'IMAP with IDLE, POP3, SMTP, rules, saved searches, the spam filter, OpenPGP and S/MIME, HTML compose, backups. Linux gets every release at the same time.',
            },
            {
              ok: true,
              title: 'Updates when you say yes',
              text: 'The AppImage checks GitHub for a new version after asking once, replaces itself and restarts. The .deb is updated by installing the newer package.',
            },
            {
              ok: true,
              title: 'Mail from Evolution, KMail, Claws and mutt',
              text: 'Maildir and MH folders come into folders on your PC, and so do mbox files and .eml messages. Thunderbird profiles bring accounts, filters, tags and address books too.',
            },
            {
              ok: true,
              title: 'Certificates from your system',
              text: 'Signed S/MIME mail is checked against the certificate authorities your distribution trusts, without fetching anything from the network.',
            },
            {
              ok: false,
              title: 'Save as PDF in one click',
              text: 'On Linux, Save as PDF opens the print dialog, where you choose Print to File. On Windows Telex writes the PDF itself.',
            },
            {
              ok: false,
              title: 'Microsoft sign-in, ARM, Flatpak and Snap',
              text: 'Outlook.com and Microsoft 365 wait for Microsoft sign-in, the next roadmap step. Builds are 64-bit x86 only, as an AppImage and a .deb.',
            },
          ]}
        />
      </GuideSection>

      <GuideSection id="install" title="Install it">
        <h3>AppImage</h3>
        <p>One file, for most 64-bit distributions. Make it runnable and start it:</p>
        <pre>
          <code>chmod +x Telex_*_amd64.AppImage{'\n'}./Telex_*_amd64.AppImage</code>
        </pre>
        <h3>.deb package</h3>
        <p>For Debian, Ubuntu, Linux Mint and their relatives:</p>
        <pre>
          <code>sudo apt install ./Telex_*_amd64.deb</code>
        </pre>
        <p>
          Both need Ubuntu 22.04 or newer (or a system of the same age) and a keyring. The{' '}
          <Link href={`${pages.download.path}#linux`}>download page</Link> has the files of the current version and
          how to check them with <code>sha256sum</code> or the GitHub CLI. To remove Telex, delete the AppImage or run{' '}
          <code>sudo apt remove telex</code>; your mail stays in <code>~/.local/share/app.telexmail.desktop</code>{' '}
          until you delete it.
        </p>
      </GuideSection>

      <GuideSection id="keys" title="A mail client for the keyboard" shot="thread">
        <p>
          Linux users often reach for a terminal client because graphical ones are slow to drive. Telex keeps the
          window but gives every common action one key: R reply, Shift+R reply all, F flag, U read or unread, Del to
          Trash, M to move, G to go to a folder, T for the whole conversation, / to search with operators such as{' '}
          <code>from:</code>, <code>is:unread</code> and <code>has:file</code>, and Z to undo.
        </p>
        <p>
          See them all on the <Link href={pages.keyboard.path}>keyboard page</Link>, or try them in the{' '}
          <Link href={pages.demo.path}>live demo</Link>, which runs Telex’s real interface in your browser.
        </p>
      </GuideSection>

      <GuideFaq items={questions} />
      <RelatedGuides current={pages.linux} />
      <CtaBand title="Try Telex on your Linux desktop." secondary={pages.demo} />
    </>
  );
}
