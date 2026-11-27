#!/usr/bin/env node
// Writes the winget manifests of a released version (packaging/winget/manifests/s/Szramuk/Telex/<version>/),
// laid out as in microsoft/winget-pkgs, so the `manifests` folder can be copied onto a fork of it as is.
//
//   node scripts/winget-manifest.mjs            # the version in src-tauri/tauri.conf.json
//   node scripts/winget-manifest.mjs 0.9.24
//
// It reads the release's SHA256SUMS and date from GitHub (public, nothing sent but the request), so run it
// after the release is published. Only the NSIS installer is listed: it installs for the current user
// (%LOCALAPPDATA%\Telex), takes /S, and its uninstall entry is HKCU\…\Uninstall\Telex, publisher
// "telexmail" (Tauri's default from the identifier). docs/releasing.md has the submission steps.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const conf = JSON.parse(readFileSync(join(root, 'src-tauri', 'tauri.conf.json'), 'utf8'));
const version = process.argv[2] ?? conf.version;
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(`Not a version: ${version}`);
  process.exit(1);
}

const repo = 'lucco669/telexmail';
const id = 'Szramuk.Telex';
const manifestVersion = '1.10.0';
const exe = `Telex_${version}_x64-setup.exe`;
const base = `https://github.com/${repo}/releases/download/v${version}`;

async function get(url, json) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Telex release script', Accept: json ? 'application/vnd.github+json' : '*/*' } });
  if (!res.ok) throw new Error(`${url}: ${res.status} ${res.statusText}`);
  return json ? res.json() : res.text();
}

const release = await get(`https://api.github.com/repos/${repo}/releases/tags/v${version}`, true);
if (release.draft) throw new Error(`v${version} is still a draft`);
const sums = await get(`${base}/SHA256SUMS`);
const line = sums.split('\n').find((l) => l.trim().endsWith(` ${exe}`));
if (!line) throw new Error(`SHA256SUMS of v${version} has no ${exe}`);
const sha = line.trim().split(/\s+/)[0].toUpperCase();
if (!/^[0-9A-F]{64}$/.test(sha)) throw new Error(`Not a SHA-256: ${sha}`);
const date = release.published_at.slice(0, 10);

const header = (kind) =>
  `# yaml-language-server: $schema=https://aka.ms/winget-manifest.${kind}.${manifestVersion}.schema.json\n` +
  `# Made by scripts/winget-manifest.mjs in ${repo}.\n\n`;
const list = (items) => items.map((i) => `- ${i}`).join('\n');
// A block scalar for the long descriptions: every line indented, none empty at the end.
const block = (text) => `|-\n${text.split('\n').map((l) => (l ? `  ${l}` : '')).join('\n')}`;

const files = {
  [`${id}.yaml`]:
    header('version') +
    `PackageIdentifier: ${id}\nPackageVersion: ${version}\nDefaultLocale: en-US\nManifestType: version\nManifestVersion: ${manifestVersion}\n`,

  [`${id}.installer.yaml`]:
    header('installer') +
    `PackageIdentifier: ${id}
PackageVersion: ${version}
InstallerType: nullsoft
Scope: user
InstallModes:
- interactive
- silent
- silentWithProgress
UpgradeBehavior: install
ProductCode: Telex
ReleaseDate: ${date}
AppsAndFeaturesEntries:
- DisplayName: Telex
  Publisher: telexmail
  ProductCode: Telex
Installers:
- Architecture: x64
  InstallerUrl: ${base}/${exe}
  InstallerSha256: ${sha}
ManifestType: installer
ManifestVersion: ${manifestVersion}
`,

  [`${id}.locale.en-US.yaml`]:
    header('defaultLocale') +
    `PackageIdentifier: ${id}
PackageVersion: ${version}
PackageLocale: en-US
Publisher: Łukasz Szramuk
PublisherUrl: https://telexmail.app
PublisherSupportUrl: https://telexmail.app/faq
PrivacyUrl: https://telexmail.app/privacy
Author: Łukasz Szramuk
PackageName: Telex
PackageUrl: https://telexmail.app
License: Freeware
LicenseUrl: https://telexmail.app/license
Copyright: Copyright © 2026 Łukasz Szramuk. All rights reserved.
ShortDescription: Fast, keyboard-driven email client. No Electron, no account.
Description: ${block(`Telex is a dense, keyboard-first desktop email client in the spirit of The Bat!.
IMAP and POP3, rules you can preview, a spam filter that learns on your PC, OpenPGP and S/MIME,
and all mail stored whole on your disk and searchable offline. Moves in from Thunderbird and Outlook.
Free for personal and business use; no account and no tracking.`)}
Moniker: telexmail
Tags:
${list(['email', 'email-client', 'mail', 'imap', 'pop3', 'smtp', 'keyboard', 'offline', 'spam-filter', 'openpgp', 's-mime', 'privacy'])}
ReleaseNotesUrl: https://github.com/${repo}/releases/tag/v${version}
Documentations:
- DocumentLabel: Keyboard
  DocumentUrl: https://telexmail.app/keyboard
- DocumentLabel: FAQ
  DocumentUrl: https://telexmail.app/faq
ManifestType: defaultLocale
ManifestVersion: ${manifestVersion}
`,

  [`${id}.locale.pl-PL.yaml`]:
    header('locale') +
    `PackageIdentifier: ${id}
PackageVersion: ${version}
PackageLocale: pl-PL
Publisher: Łukasz Szramuk
Author: Łukasz Szramuk
PackageName: Telex
License: Freeware
ShortDescription: Szybki program pocztowy obsługiwany z klawiatury. Bez Electrona, bez konta.
Description: ${block(`Telex to gęsty program pocztowy dla ludzi, którzy żyją w skrzynce, w duchu The Bat!.
IMAP i POP3, reguły z podglądem, filtr spamu, który uczy się na Twoim komputerze, OpenPGP i S/MIME,
a cała poczta jest zapisana na dysku i przeszukiwalna offline. Przeprowadzka z Thunderbirda i Outlooka.
Darmowy do użytku prywatnego i firmowego, bez konta i bez śledzenia.`)}
Tags:
${list(['poczta', 'e-mail', 'klient-poczty', 'imap', 'pop3', 'klawiatura', 'offline', 'filtr-spamu'])}
ManifestType: locale
ManifestVersion: ${manifestVersion}
`,
};

const dir = join(root, 'packaging', 'winget', 'manifests', 's', 'Szramuk', 'Telex', version);
mkdirSync(dir, { recursive: true });
for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
console.log(`Wrote ${Object.keys(files).length} files to ${dir} (${exe}, ${sha.slice(0, 12)}…, ${date}).`);
