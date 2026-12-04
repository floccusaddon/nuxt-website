Floccus doesn't store your bookmarks itself. You choose a place that all your devices can reach, and floccus keeps your browsers in sync with it. Here's how to pick one.

## Quick answers

- **You want the simplest setup:** use **Google Drive** or **Dropbox**, whichever you already have. Set an encryption passphrase if you don't want the provider to be able to read your bookmarks.
- **You want to see and manage your bookmarks in a web app, too:** use **Linkwarden** (self-hosted or at [linkwarden.app](https://linkwarden.app)), **Karakeep** (self-hosted) or **Nextcloud Bookmarks** (if you have a Nextcloud).
- **You want end-to-end encryption:** use **WebDAV**, **S3**, **Google Drive** or **Dropbox** and set a passphrase.
- **You want to host everything yourself:** all methods except Google Drive and Dropbox can run on your own server, e.g. Nextcloud, Linkwarden, Karakeep, a WebDAV server, MinIO or Garage for S3, or Gitea for Git.
- **You want a history of every change:** use **Git**. Every sync that changes something creates a commit, so you can see and restore older versions of your bookmarks.
- **You already have a NAS or cloud storage with WebDAV:** use **WebDAV**. [Check whether your provider supports it](https://community.cryptomator.org/t/webdav-urls-of-common-cloud-storage-services/75).

## Comparison

| Sync method | Web interface | End-to-end encryption | Keeps order | Self-hostable | Links supported |
|---|---|---|---|---|---|
| Nextcloud Bookmarks | Yes | No | Yes | Yes | http(s), ftp, javascript |
| Linkwarden | Yes | No | Yes¹ | Yes | http(s), ftp, javascript |
| Karakeep | Yes | No | No | Yes | http(s) only |
| WebDAV | No | Optional | Yes | Yes | All² |
| S3 bucket | No | Optional | Yes | Yes | All² |
| Google Drive | No | Optional | Yes | No | All² |
| Dropbox | No | Optional | Yes | No | All² |
| Git | No | No | Yes | Yes | All² |

¹ Requires Linkwarden 2.17 or later. Folders are always kept above the bookmarks.<br>
² Including `data:`, `file:` and browser-internal links like `chrome://` (the latter only between Chromium-based browsers).

All methods work with the browser extension as well as the floccus app for Android and iOS.

## Things to keep in mind

- **App-based methods** (Nextcloud Bookmarks, Linkwarden, Karakeep) store each bookmark individually in the app. You can browse, search and edit them from any web browser, but they can't be end-to-end encrypted.
- **File-based methods** (WebDAV, S3, Google Drive, Dropbox, Git) store all your bookmarks in a single file, in XBEL format (WebDAV, S3 and Git can also use HTML). You can't browse it as nicely, but it supports every kind of link, and all of them except Git can be end-to-end encrypted.
- **Google Drive** login doesn't work in some browsers, e.g. Ungoogled Chromium. Use a different method there.
- **Karakeep** doesn't keep the order of your bookmarks, so they may be re-sorted after syncing.
- **Credentials:** Google Drive and Dropbox use a login that never reveals your password to floccus. For the other methods, it's best to use a dedicated access token or app password where possible. See the [FAQ](/faq#credentials) for details.

## Can I change my mind later?

Yes. Make a backup of your bookmarks first, just in case. Then, on one device, remove the old profile and create a new one with a different sync method for the same local folder. On the first sync, floccus will upload your bookmarks to the new place. After that, do the same on your other devices; their first sync will merge their bookmarks with the ones already on the server, as described in [Add another browser or device](/guides#second-device).
