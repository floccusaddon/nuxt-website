This privacy policy explains which personal data is processed when you use the floccus browser extension and the floccus apps for Android and iOS (together "floccus"), and when you visit the website floccus.org (the "website").

**In short:** floccus contains no analytics, no tracking and no advertising. Your bookmarks, your credentials and your settings stay on your device and on the server you choose to sync with. They are never sent to me. The website does not use cookies, and only collects anonymous visitor statistics.

## Who is responsible

The controller within the meaning of the EU General Data Protection Regulation (GDPR) is:

Marcel Klehr\
Adalbert-Stifter-Straße 2\
76275 Ettlingen\
Germany\
E-mail: mklehr@gmx.net

I develop floccus as an individual. I am not required to appoint a data protection officer and have not appointed one. If you have questions about this policy or want to exercise your rights, write to the e-mail address above. See also the [legal notice](/imprint).

## Terms used in this policy

- **Profile:** a sync configuration that you create in floccus. It consists of the sync method, the address of the sync server, your credentials for it, and your sync settings. Older versions of floccus called this an "account".
- **Sync server:** the server or service that you choose to store your bookmarks on: your own or someone else's Nextcloud, Linkwarden or Karakeep instance, a WebDAV server, an S3-compatible storage, a Git repository, Google Drive or Dropbox. I do not operate any sync server.
- **Store:** the service you downloaded floccus from: the Chrome Web Store, Mozilla Add-ons, Microsoft Edge Add-ons, Google Play, the Apple App Store, F-Droid or GitHub.

## Using floccus

### Data that stays on your device

Floccus processes the following data on your device to sync your bookmarks. None of it is transmitted to me, and I have no way to access it.

- **Bookmarks.** Floccus can read and change all bookmarks stored in your browser (browser extension), or the bookmarks you keep in the app (Android and iOS). For each bookmark this covers the title, the URL and its position in your folders. Floccus also keeps a local copy of the last synced state, to be able to detect changes.
- **Open tabs.** Only if you create a profile that syncs your browser tabs, floccus reads the titles and URLs of your open tabs and your tab groups.
- **Profile data.** The address of your sync server, your user name, your password, access token or access key, your encryption passphrase if you set one, and your sync settings. These are saved in the storage that your browser or operating system provides to floccus. They are not additionally encrypted there. They are included in the file that is created when you export your profiles, with the exception of the authorization tokens for Google Drive and Dropbox.
- **Debug log.** Floccus keeps a log of its recent actions (the latest 1000 entries) on your device, to help find the cause of problems. The log can contain bookmark titles and URLs, the address of your sync server and your user name. It only leaves your device if you download it and decide to send it to someone. You can download a redacted version, in which bookmark data and server addresses are replaced.
- **Browsing history (optional permission).** If you turn on "Count clicks" in a Nextcloud Bookmarks profile, floccus asks for access to your browsing history. It uses that only to notice when you open a page that is one of your synced bookmarks. Your history is not stored by floccus, and nothing about pages that are not synced bookmarks is sent anywhere.

Because this data is processed only on your device and under your control, I do not act as a controller or a processor for it.

### Data sent to your sync server

When floccus syncs, it connects directly from your device to your sync server and transmits:

- your **credentials** for that server, to authenticate;
- your **bookmarks** in the folder you chose to sync (titles, URLs and folder structure), or your open tabs if the profile syncs tabs;
- technical data that is part of every internet connection, such as your **IP address**.

If you turn on "Count clicks" in a Nextcloud Bookmarks profile, floccus also tells your Nextcloud server the URL of a synced bookmark each time you open it. This is off by default.

With the WebDAV, S3, Google Drive and Dropbox sync methods you can set a passphrase. Floccus then encrypts your bookmarks on your device before uploading them, so the operator of the sync server cannot read them. The other sync methods do not support this, so your bookmarks are readable by whoever operates the sync server. In all cases the operator can see when and from which IP address you sync.

The operator of your sync server decides how that data is handled and is responsible for it, not me. Your bookmarks are as secure as the sync server you choose. Please read the privacy policy of the service you use. I cannot make any assurances about it.

### Google Drive and Dropbox

If you choose Google Drive or Dropbox as your sync server, you sign in on a page of Google (Google Ireland Limited / Google LLC) or Dropbox (Dropbox International Unlimited Company / Dropbox, Inc.). Floccus never sees your password for these services. It receives an authorization token, which is stored on your device only and is used to talk to the service directly from your device.

- **Google Drive:** floccus requests access only to files that it created itself (the `drive.file` permission). It cannot see your other files. It reads the display name of your Google account once, to label the profile.
- **Dropbox:** floccus requests permission to read and write files and file metadata in your Dropbox and to read basic account information. It uses this only to read and write the bookmarks file you configured, and reads the display name of your Dropbox account once, to label the profile.

Floccus' use of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements. Data from your Google or Dropbox account is used only to provide the sync functionality on your device. It is not transferred to me or to anyone else, and is not used for advertising or for any other purpose.

You can withdraw the access at any time in your [Google account](https://myaccount.google.com/connections) or under [connected apps in Dropbox](https://www.dropbox.com/account/connected_apps).

### Other connections floccus makes

Apart from syncing, floccus only connects to the internet in these cases:

- **Icons of bookmarked sites (Android and iOS, optional).** If you turn on "Allow network usage" in a profile, the app loads the pages you bookmarked in order to display their icons. The operators of these sites then receive your IP address, like when you visit them. This is off by default.
- **Titles of shared links (Android and iOS).** When you share a link to the floccus app to save it as a bookmark, the app loads that page once to suggest a title. The operator of that site receives your IP address.
- **Uninstall page (browser extension).** When you remove the extension, your browser opens floccus.org/uninstall. The address of that page contains the version number of floccus you were using, and nothing else. The section about the website below applies to this visit.
- **Links.** Floccus contains links to this website, to GitHub, to the stores and to donation services. Nothing is transmitted to them unless you open such a link.

### Stores

When you download or update floccus, the store you use processes personal data (for example your store account and your IP address) under its own responsibility and its own privacy policy. I only receive aggregated statistics from the stores, such as the number of installations, and the reviews you publish there. I do not receive any of the data you enter in floccus from them, and they do not receive any of it from floccus.

## Visiting floccus.org

### Hosting

The website is hosted on GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When you open a page, GitHub necessarily processes your IP address and technical details of the request (date and time, the page requested, browser and operating system) and may store them in log files for security purposes. I have no access to these log files. The legal basis is my legitimate interest in providing the website securely and reliably (Art. 6(1)(f) GDPR). GitHub may process this data in the USA. GitHub, Inc. is certified under the EU-U.S. Data Privacy Framework, so the transfer is covered by an adequacy decision of the European Commission (Art. 45 GDPR). More information: [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

### Visitor statistics

I use Plausible Analytics, a service of Plausible Insights OÜ, Västriku tn 2, 50403 Tartu, Estonia, to count how many people visit the website, which pages they view, which site referred them and which external links they click. Plausible works without cookies and does not store anything on your device. It processes your IP address and browser details only briefly to count unique visits per day, does not store them, and does not allow me to identify you or to recognize you on another day or another website. The data is processed on servers in the European Union. The legal basis is my legitimate interest in understanding how the website is used in a way that does not track visitors (Art. 6(1)(f) GDPR). More information: [Plausible data policy](https://plausible.io/data-policy).

### Fonts, icons and other content

The website does not load anything from third-party servers except the statistics script described above. The fonts and icons are delivered together with the website from the same server. The latest post of the floccus account on Mastodon, which is displayed on the home page, and the usage numbers and release notes are retrieved when the website is built, not by your browser. No data about you is sent to Google Fonts, to a content delivery network, to Mastodon or to the stores when you visit the website.

### Cookies and local storage

The website does not set cookies and does not store or read any information on your device.

### Links to other services

The website links to the stores, to GitHub, to Mastodon, to YouTube and to donation services (GitHub Sponsors, Liberapay, Open Collective, PayPal, Patreon, Ko-fi, Wero and bank transfer). These are plain links: no data is sent to these services until you open one. From then on, the privacy policy of that service applies. If you donate, the payment service passes on to me the details that come with the payment, such as your name and the amount. I use them only to receive the donation and to meet my legal accounting obligations (Art. 6(1)(c) and (f) GDPR), and keep them for as long as tax and commercial law requires.

## Contacting me and reporting problems

If you send me an e-mail, I process your e-mail address and the content of your message, including a debug log if you attach one, in order to answer you and to fix the problem you report. The legal basis is my legitimate interest in handling your request and improving floccus (Art. 6(1)(f) GDPR). I delete such messages once the matter is settled and they are no longer needed, unless the law requires me to keep them.

Bug reports and discussions take place on GitHub. Everything you post there is public and is processed by GitHub under its own privacy statement. A debug log can contain your bookmarks, so please use the redacted log when you post one in public.

## Recipients and retention

I do not sell personal data and do not pass it on to anyone, except to the service providers named in this policy. Since floccus does not send me any data, I do not store any data about how you use floccus. Website statistics contain no personal data and are kept without a time limit. There is no automated decision-making and no profiling.

You are not obliged to provide any personal data. Without credentials for a sync server, however, floccus cannot sync your bookmarks.

## Your rights

Where I process personal data about you, you have the right to:

- obtain access to that data (Art. 15 GDPR),
- have incorrect data rectified (Art. 16 GDPR),
- have data erased (Art. 17 GDPR),
- have the processing restricted (Art. 18 GDPR),
- receive data you provided in a portable format (Art. 20 GDPR),
- lodge a complaint with a data protection supervisory authority (Art. 77 GDPR), for example the one at your place of residence. The authority responsible for me is the Landesbeauftragter für den Datenschutz und die Informationsfreiheit Baden-Württemberg, Stuttgart, Germany.

**Right to object: where I process your personal data on the basis of legitimate interests (Art. 6(1)(f) GDPR), you have the right to object to that processing at any time on grounds relating to your particular situation (Art. 21 GDPR).**

To exercise these rights, write to the e-mail address given above. For data that floccus stores on your device or on your sync server, you are in control yourself: you can delete profiles in floccus, remove floccus from your device, and delete your bookmarks on the sync server. For data held by the operator of your sync server or by a store, please contact that operator.

## License

Please also read the [License](/license), which governs the use of floccus and the liability of its authors.

## Changes to this policy

I may update this policy when floccus or the website changes, or when the law requires it. The current version is always available on this page.

 * Effective as of Sep 28, 2018
 * Updated on July 25, 2026 to clarify some details
 * Updated on December 11, 2026: rewritten to cover the mobile apps and the website, and to add the information required by the GDPR. The website no longer loads fonts, icons or Mastodon posts from third-party servers.
