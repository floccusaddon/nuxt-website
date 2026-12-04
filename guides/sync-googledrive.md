<img src="../screen_gdrive_options.png" class="float-md-right" style="width: 500px; border: 1px solid grey;" />

Store your bookmarks in a file in your Google Drive. This is the simplest way to get started. Set a passphrase if you don't want Google to be able to read your bookmarks.

> **Before you start:** Turn off your browser's built-in bookmark sync (e.g. Firefox Sync or Chrome Sync) and any other bookmark sync extension on this device. If two sync tools change the same bookmarks, you will likely end up with duplicates.

## Setting up the profile

1. Open the floccus panel and create a new profile.
2. Under "How do you want to sync?", select **Google Drive** and click "Continue".
3. Optionally, give the profile a label, e.g. "Personal bookmarks".
4. Click "Login with Google", sign in and grant floccus access to your Google Drive. Floccus never sees your Google password and can only access the files it created itself.
5. Under "Which Folders do you want to sync?", enter the name of the **bookmarks file** (by default `bookmarks.xbel`). Only enter a file name, not a path, and make sure the name is unique in your Drive. Floccus places the file in the topmost folder of your Drive.
6. If you'd like to encrypt your bookmarks before they are stored in your Drive, set a **passphrase**. If you leave it empty, your bookmarks won't be encrypted. Use the same passphrase on all your devices.
7. In the browser, choose the **bookmarks folder** to sync by clicking the folder icon. It's a good idea to choose a dedicated folder, so you don't sync anything you don't want synced. Instead of a folder, you can also [sync your open tabs](/guides#tabs). The Android and iOS app skip this step.
8. Under "How do you want syncing to work?", choose when floccus should sync and which [sync strategy](/guides#strategies) to use. The defaults work well for most people.

## Good to know

- Supported links: `http(s):`, `ftp:`, `data:`, `file:`, `javascript:` and browser-internal links like `chrome://` (the latter only between Chromium-based browsers).
- The order of your bookmarks is kept.
- End-to-end encryption is optional: set a passphrase to use it.
- The bookmarks file is always stored in XBEL format.
- Logging in with Google doesn't work in some browsers, e.g. Ungoogled Chromium. Use a different sync method there.

**Next:** [Set up floccus on your other browsers and devices](/guides#second-device) with the same settings.
