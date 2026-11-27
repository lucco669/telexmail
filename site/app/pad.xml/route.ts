import { getLatestRelease } from '@/lib/release';
import { site } from '@/lib/site';

// /pad.xml: Telex as a PAD file (Portable Application Description 4.0, the XML_DIZ_INFO layout), which
// download catalogs read to list a program and to notice its new versions (Slunečnice, Stahuj, FileHorse).
// It follows the newest release the way the download page does, so it needs no edit after a release.
// No postal address or phone: the catalogs that ask for one get it from the form, not from here.

const descriptions = {
  English: {
    keywords: 'email client,IMAP,POP3,SMTP,keyboard,offline search,spam filter,rules,OpenPGP,S/MIME,Thunderbird alternative,The Bat! alternative',
    45: 'Fast, keyboard-driven email client',
    80: 'Fast, keyboard-driven email client for Windows and Linux. No account.',
    250: 'A dense, keyboard-first email client in the spirit of The Bat!: IMAP and POP3, rules you can preview, a spam filter that learns on your PC, OpenPGP and S/MIME, and all mail stored and searchable offline. Free, no account.',
    450: 'Telex is a dense, keyboard-first desktop email client in the spirit of The Bat!. It syncs IMAP both ways and receives POP3, sorts mail with rules you can preview, learns spam on your PC, reads and writes OpenPGP and S/MIME, and keeps all mail on your disk, searchable offline. It moves in from Thunderbird and Outlook. Small, built in Rust, with no account and no tracking. Free for personal and business use.',
    2000: `Telex is a desktop email client for people who live in their inbox. It is small, starts at once and is built in Rust, not Electron.

- Dense and keyboard-first: 20-pixel rows show thirty messages on a screen; reply, flag, move, tag, undo and search are one key each.
- Your mail on your disk: every message is stored whole in a local mail base and searchable offline across accounts, with saved searches.
- Rules in the spirit of The Bat!'s Sorting Office: match senders, text, headers and attachments, preview the matches, then file, flag, tag, copy, forward or auto-reply; each change leaves a note saying why.
- Private by default: remote images blocked, passwords in the system's store, a spam filter and scam checks that run on your PC, no Telex account or server between you and your mail.
- IMAP (two-way sync, push with IDLE) and POP3; SMTP with undo send and send later; HTML or plain text; tags shared with Thunderbird; calendar invitations; an address book with vCard; OpenPGP and S/MIME.
- Moves in from Thunderbird and Outlook (.pst): mail, filters, tags and address books.
- Fourteen themes that meet WCAG AA contrast, six fonts, text up to 200%.
- In English, Polish, German, Czech, Slovak, Ukrainian, Spanish, French and Italian.

Free for personal and business use. Windows 10 and 11 (64-bit), Linux (AppImage, .deb).`,
  },
  Polish: {
    keywords: 'program pocztowy,klient poczty,IMAP,POP3,klawiatura,wyszukiwanie offline,filtr spamu,reguły,OpenPGP,S/MIME,alternatywa dla The Bat!',
    45: 'Szybki program pocztowy z klawiatury',
    80: 'Szybki program pocztowy dla Windows i Linuksa, obsługiwany z klawiatury.',
    250: 'Gęsty program pocztowy w duchu The Bat!: IMAP i POP3, reguły z podglądem, filtr spamu uczący się na Twoim komputerze, OpenPGP i S/MIME, cała poczta na dysku i przeszukiwalna offline. Darmowy, bez konta.',
    450: 'Telex to gęsty program pocztowy obsługiwany z klawiatury, w duchu The Bat!. Synchronizuje IMAP w obie strony i odbiera POP3, sortuje pocztę regułami z podglądem, uczy się spamu na Twoim komputerze, czyta i pisze OpenPGP i S/MIME, a całą pocztę trzyma na dysku, przeszukiwalną offline. Poprawnie dekoduje Windows-1250. Przenosi pocztę z Thunderbirda i Outlooka. Darmowy, bez konta i bez śledzenia.',
    2000: `Telex to program pocztowy dla ludzi, którzy żyją w skrzynce. Jest mały, startuje od razu i jest napisany w Ruście, nie w Electronie.

- Gęsty i z klawiatury: wiersze po 20 pikseli mieszczą trzydzieści wiadomości na ekranie; odpowiedź, flaga, przeniesienie, etykieta, cofnięcie i szukanie to jeden klawisz.
- Poczta na Twoim dysku: każda wiadomość zapisana w całości w lokalnej bazie, przeszukiwalna offline we wszystkich kontach, z zapisanymi wyszukiwaniami.
- Reguły w duchu Sortowni z The Bat!: nadawcy, treść, nagłówki i załączniki, podgląd dopasowań, potem przeniesienie, flaga, etykieta, kopia, przekazanie lub autoodpowiedź; każda zmiana zostawia notkę z powodem.
- Prywatny od początku: zdalne obrazki zablokowane, hasła w magazynie systemu, filtr spamu i ostrzeżenia przed oszustwami działające na Twoim komputerze, bez konta i bez serwera Telex pomiędzy Tobą a pocztą.
- Polskie znaki bez niespodzianek: Windows-1250 i ISO-8859-2 dekodowane poprawnie, szukanie bez ogonków, cytat „Dnia … napisał(a):”.
- IMAP (synchronizacja w obie strony, IDLE) i POP3; wysyłka z cofnięciem i wysyłką później; HTML lub zwykły tekst; kalendarz, książka adresowa z vCard, OpenPGP i S/MIME.
- Przeprowadzka z Thunderbirda i Outlooka (.pst): poczta, filtry, etykiety i książki adresowe.

Darmowy do użytku prywatnego i firmowego. Windows 10 i 11 (64-bit), Linux (AppImage, .deb).`,
  },
};

// PAD's limits: a description longer than its field is refused by the catalogs, so the build stops here.
for (const [language, d] of Object.entries(descriptions)) {
  for (const size of [45, 80, 250, 450, 2000] as const) {
    if ([...d[size]].length > size) throw new Error(`pad.xml: the ${language} ${size}-character description has ${[...d[size]].length}`);
  }
}

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tag = (name: string, value: string | number = '') => `<${name}>${xml(String(value))}</${name}>`;
const block = (name: string, lines: string[], indent: string) =>
  [`${indent}<${name}>`, ...lines.map((l) => `${indent}  ${l}`), `${indent}</${name}>`];

export async function GET() {
  const release = await getLatestRelease();
  if (!release?.exe) return new Response('No release yet', { status: 404 });
  const day = new Date(release.date);
  const pad = (n: number) => String(n).padStart(2, '0');
  const bytes = release.exe.size;

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<XML_DIZ_INFO>',
    ...block('MASTER_PAD_VERSION_INFO', [
      tag('MASTER_PAD_VERSION', '4.0'),
      tag('MASTER_PAD_EDITOR', `${site.url}/pad.xml`),
      tag('MASTER_PAD_INFO', 'Portable Application Description, or PAD for short, is a data set that is used by shareware authors to disseminate information to anyone interested in their software products.'),
    ], '  '),
    ...block('Company_Info', [
      tag('Company_Name', 'Łukasz Szramuk'),
      tag('Address_1'), tag('Address_2'), tag('City_Town'), tag('State_Province'), tag('Zip_Postal_Code'),
      tag('Country', 'Poland'),
      tag('Company_WebSite_URL', site.url),
      ...block('Contact_Info', [
        tag('Author_First_Name', 'Łukasz'), tag('Author_Last_Name', 'Szramuk'), tag('Author_Email', site.contact),
        tag('Contact_First_Name', 'Łukasz'), tag('Contact_Last_Name', 'Szramuk'), tag('Contact_Email', site.contact),
      ], ''),
      ...block('Support_Info', [
        tag('Sales_Email', site.contact), tag('Support_Email', site.contact), tag('General_Email', site.contact),
        tag('Sales_Phone'), tag('Support_Phone'), tag('General_Phone'), tag('Fax_Phone'),
      ], ''),
    ], '  '),
    ...block('Program_Info', [
      tag('Program_Name', site.name),
      tag('Program_Version', release.version),
      tag('Program_Release_Month', pad(day.getUTCMonth() + 1)),
      tag('Program_Release_Day', pad(day.getUTCDate())),
      tag('Program_Release_Year', day.getUTCFullYear()),
      tag('Program_Cost_Dollars', 0),
      tag('Program_Cost_Other_Code'), tag('Program_Cost_Other'),
      tag('Program_Type', 'Freeware'),
      tag('Program_Release_Status', 'Minor Update'),
      tag('Program_Install_Support', 'Install and Uninstall'),
      tag('Program_OS_Support', 'Windows 10,Windows 11,Linux'),
      tag('Program_Language', 'English,Polish,German,Czech,Slovak,Ukrainian,Spanish,French,Italian'),
      tag('Program_Change_Info', `See ${site.url}/changelog`),
      tag('Program_Specific_Category', 'E-mail Clients'),
      tag('Program_Category_Class', 'Communications::E-Mail Clients'),
      tag('Program_System_Requirements', 'Windows 10 or 11, 64-bit, with WebView2 (built into Windows 11); or Linux x86-64 with WebKitGTK 4.1'),
      ...block('File_Info', [
        tag('File_Size_Bytes', bytes),
        tag('File_Size_K', Math.round(bytes / 1024)),
        tag('File_Size_MB', (bytes / 1024 / 1024).toFixed(2)),
      ], ''),
      ...block('Expire_Info', [
        tag('Has_Expire_Info', 'N'), tag('Expire_Count'), tag('Expire_Based_On', 'Days'), tag('Expire_Other_Info'),
        tag('Expire_Month'), tag('Expire_Day'), tag('Expire_Year'),
      ], ''),
    ], '  '),
    ...block('Program_Descriptions', Object.entries(descriptions).flatMap(([language, d]) =>
      block(language, [
        tag('Keywords', d.keywords),
        tag('Char_Desc_45', d[45]),
        tag('Char_Desc_80', d[80]),
        tag('Char_Desc_250', d[250]),
        tag('Char_Desc_450', d[450]),
        tag('Char_Desc_2000', d[2000]),
      ], '')), '  '),
    ...block('Web_Info', [
      ...block('Application_URLs', [
        tag('Application_Info_URL', site.url),
        tag('Application_Order_URL'),
        tag('Application_Screenshot_URL', `${site.url}/opengraph-image.png`),
        tag('Application_Icon_URL', `${site.url}/icon-192.png`),
        tag('Application_XML_File_URL', `${site.url}/pad.xml`),
      ], ''),
      ...block('Download_URLs', [
        tag('Primary_Download_URL', release.exe.url),
        tag('Secondary_Download_URL', `${site.url}/download`),
        tag('Additional_Download_URL_1', release.appimage?.url ?? ''),
        tag('Additional_Download_URL_2', release.deb?.url ?? ''),
      ], ''),
    ], '  '),
    ...block('Permissions', [
      tag('Distribution_Permissions', 'Unmodified copies of the installers may be listed and offered for download. Do not wrap them in other installers or change them.'),
      tag('EULA', `${site.url}/license`),
    ], '  '),
    '</XML_DIZ_INFO>',
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
