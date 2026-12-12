import { CtaBand } from '@/components/CtaBand';
import { GuideSection } from '@/components/Guide';
import { PageHeader } from '@/components/PageHeader';
import { PageLink as Link } from '@/components/PageNavigation';
import { pages } from '@/lib/pages';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(pages.offlineSearch);

export default function OfflineSearchPage() {
  return (
    <>
      <PageHeader
        page={pages.offlineSearch}
        title="Search your email offline."
        lead="Telex searches the mail it has downloaded to your Windows or Linux PC. Find a message across accounts, save a search you use every week, or bring an old archive into the same search."
      >
        <a href="#queries" className="btn btn-primary">Try a search</a>
        <Link href={pages.demo.path} className="btn">Open the browser demo</Link>
      </PageHeader>

      <GuideSection id="queries" title="Start with the message you remember" shot="suggest">
        <p>
          Press <kbd>/</kbd>. Start in the current folder if you know where the message belongs. Press <kbd>Tab</kbd>{' '}
          in the search box to switch to All mail if it could be in another account, Sent, or a local archive.
          Sender and subject matches appear first, with message text included after a short pause. Search Spam or
          Trash directly from its folder.
        </p>
        <ul>
          <li><code>has:file is:unread</code> finds unread messages with attachments. Try it in the demo.</li>
          <li><code>from:billing@example.com after:2026-09 has:file</code> narrows a search to one sender, a date and an attachment.</li>
          <li><code>tag:work is:flagged</code> brings flagged mail with your Work tag into one list.</li>
        </ul>
        <p>
          <code>has:file</code> checks whether a message has an attachment. Open an attached PDF or spreadsheet
          to look inside it.
        </p>
      </GuideSection>

      <GuideSection id="older" title="Bring older messages into the search">
        <p>
          An IMAP account starts by downloading the latest 300 messages from each folder. All mail searches the
          messages Telex has on this PC. If webmail finds an older message that Telex misses, open its folder while
          you’re connected, clear the search box and use <b>Download</b> in the status bar. Then run the search again.
        </p>
        <p>
          Try this before a trip. Pick one message and attachment you’ll need, find them in Telex, disconnect
          and open both again. Remote images still need a connection. Encrypted messages can be opened with your keys,
          but their decrypted text is kept out of the search index.
        </p>
      </GuideSection>

      <GuideSection id="saved" title="Keep a search you use every week" shot="saved-searches">
        <ol>
          <li>Run a query and choose the current folder or All mail.</li>
          <li>Click <b>Save search</b> beside the search box and give it a name, such as “Files to review.”</li>
          <li>Open it from the folder list. Telex runs the query again against the mail currently on your PC.</li>
        </ol>
        <p>
          A saved search stores the query, its scope and list options such as <b>Search message text too</b>.
          The messages stay in their folders. If
          you mark a result as read, it drops out of an unread search the next time it runs. Deleting the saved
          search leaves the messages intact.
        </p>
      </GuideSection>

      <GuideSection id="archive" title="Choose where your archive lives">
        <p>
          Use a regular IMAP folder when you want the same archive in webmail and on other devices. Use a folder
          under <b>Folders on this PC</b> when you want to keep an archive locally. Moving mail there removes it
          from the server when the move syncs. To leave the originals in place and keep a separate file, download
          the older mail you need, then right-click the folder and choose <b>Save as mbox</b>.
        </p>
        <p>
          POP3 also keeps its working folders on this PC. Its setting for leaving messages on the server controls
          the server’s copies. Back up mail that exists only on your PC from <b>Settings › Backups</b> to a location
          that will survive a disk failure.
        </p>
        <p>
          You can search an archive you already have by importing <code>.eml</code> or mbox files into a local
          folder. For whole folders from another mail client, start with the guides to{' '}
          <Link href={pages.thunderbird.path}>Thunderbird Local Folders</Link> or{' '}
          <Link href={pages.outlook.path}>Outlook PST archives</Link>.
        </p>
      </GuideSection>

      <CtaBand title="Try Telex with your own mail." secondary={pages.performance} />
    </>
  );
}
