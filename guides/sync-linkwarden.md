<img src="../screen_linkwarden_settings.png" class="float-md-right" style="width: 500px; border: 1px solid grey;" />

Sync your bookmarks with [Linkwarden](https://linkwarden.app), an open source bookmark manager that you can self-host or use as a service at cloud.linkwarden.app. You can then also browse, search and manage your bookmarks in Linkwarden's web app.

> **Before you start:** Turn off your browser's built-in bookmark sync (e.g. Firefox Sync or Chrome Sync) and any other bookmark sync extension on this device. If two sync tools change the same bookmarks, you will likely end up with duplicates.

## Before you start

Create an **access token** for floccus in the Linkwarden settings. Floccus can't log in with your account password.

## Setting up the profile

1. Open the floccus panel and create a new profile.
2. Under "How do you want to sync?", select **Linkwarden** and click "Continue".
3. Optionally, give the profile a label, e.g. "Personal bookmarks".
4. Under "Which server do you want to sync to?", enter the **URL of your Linkwarden server**, e.g. `https://cloud.linkwarden.app/` for the hosted service. Then enter your **username** and the **access token** you created.
5. Under "Which Folders do you want to sync?", enter the name of the **collection** to sync with (by default "Floccus"). All your bookmarks and folders will be stored in this collection, and only links in this collection will be synced with your browser.
6. In the browser, choose the **bookmarks folder** to sync by clicking the folder icon. It's a good idea to choose a dedicated folder, so you don't sync anything you don't want synced. Instead of a folder, you can also [sync your open tabs](/guides#tabs). The Android and iOS app skip this step.
7. Under "How do you want syncing to work?", choose when floccus should sync and which [sync strategy](/guides#strategies) to use. The defaults work well for most people.

## Good to know

- Supported links: `http(s):`, `ftp:` and `javascript:`. Other links are ignored and left alone.
- The order of your bookmarks is kept with Linkwarden 2.17 or later. Linkwarden can't place collections between links, so folders are always kept above the bookmarks.
- End-to-end encryption is not available with this method.
- If you see 404 errors, update Linkwarden to the latest version.

**Next:** [Set up floccus on your other browsers and devices](/guides#second-device) with the same settings.
