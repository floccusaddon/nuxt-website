Store your bookmarks in a file on any WebDAV server. Many cloud storage providers and NAS devices support WebDAV, and you can also host your own. [Check whether your provider supports WebDAV](https://community.cryptomator.org/t/webdav-urls-of-common-cloud-storage-services/75).

> **Before you start:** Turn off your browser's built-in bookmark sync (e.g. Firefox Sync or Chrome Sync) and any other bookmark sync extension on this device. If two sync tools change the same bookmarks, you will likely end up with duplicates.

## Setting up the profile

1. Open the floccus panel and create a new profile.
2. Under "How do you want to sync?", select **WebDAV share** and click "Continue".
3. Optionally, give the profile a label, e.g. "Personal bookmarks".
4. Under "Which server do you want to sync to?", enter your **WebDAV URL**. You can pick your provider from the list of predefined server URLs, or enter the URL of your own server, e.g. `https://webdav.provider.com/`. The URL should end with a slash.
5. Enter your **username** and **password**.
6. If you'd like to encrypt your bookmarks before they are stored on the server, set a **passphrase**. If you leave it empty, your bookmarks won't be encrypted. Use the same passphrase on all your devices.
   <img src="../screen_webdav_settings.png" />
7. Under "Which Folders do you want to sync?", enter the path of the **bookmarks file** on the server, relative to your WebDAV URL (by default `bookmarks.xbel`). You can put it in a folder, e.g. `personal_stuff/bookmarks.xbel`, but all folders in the path must already exist. Then choose the **file format**: XBEL or HTML.
8. In the browser, choose the **bookmarks folder** to sync by clicking the folder icon. It's a good idea to choose a dedicated folder, so you don't sync anything you don't want synced. Instead of a folder, you can also [sync your open tabs](/guides#tabs). The Android and iOS app skip this step.
9. Under "How do you want syncing to work?", choose when floccus should sync and which [sync strategy](/guides#strategies) to use. The defaults work well for most people.

## Good to know

- Supported links: `http(s):`, `ftp:`, `data:`, `file:`, `javascript:` and browser-internal links like `chrome://` (the latter only between Chromium-based browsers).
- The order of your bookmarks is kept.
- End-to-end encryption is optional: set a passphrase to use it.
- While syncing, floccus creates a lock file next to your bookmarks file (e.g. `bookmarks.xbel.lock`) to prevent two devices from syncing at the same time. It's deleted again when the sync is finished.

**Next:** [Set up floccus on your other browsers and devices](/guides#second-device) with the same settings.
