Sync your bookmarks with the open source Bookmarks app for [Nextcloud](https://nextcloud.com), which you can self-host or rent from a provider. You can then also browse, search and manage your bookmarks in the Bookmarks app in Nextcloud.

> **Before you start:** Turn off your browser's built-in bookmark sync (e.g. Firefox Sync or Chrome Sync) and any other bookmark sync extension on this device. If two sync tools change the same bookmarks, you will likely end up with duplicates.

## Before you start

Make sure the Bookmarks app is installed in your Nextcloud. Your Nextcloud admin can install it from the Nextcloud app store.

## Setting up the profile

1. Open the floccus panel and create a new profile.
2. Under "How do you want to sync?", select **Nextcloud Bookmarks** and click "Continue".
3. Optionally, give the profile a label, e.g. "Personal bookmarks".
4. Under "Which server do you want to sync to?", enter your **Nextcloud URL**. This is the URL you use to open your Nextcloud, e.g. `https://mycloud.provider.com`. Click "Connect".
5. Click "Sign in with Nextcloud". Your Nextcloud opens in a new window, where you can log in and grant floccus access. Floccus then receives an app password that you can revoke at any time in your Nextcloud's security settings.
   <img src="../screen_chrome_options.png" />
6. Under "Which Folders do you want to sync?", you can enter a **Server target**: a folder in the Bookmarks app (not in Nextcloud Files) to sync with. Leave it empty to sync with all your bookmarks in the app.
   <img src="../screen_nc_folder_mapping.png" />
7. In the browser, choose the **bookmarks folder** to sync by clicking the folder icon. It's a good idea to choose a dedicated folder, so you don't sync anything you don't want synced. Instead of a folder, you can also [sync your open tabs](/guides#tabs). The Android and iOS app skip this step.
8. Under "How do you want syncing to work?", choose when floccus should sync and which [sync strategy](/guides#strategies) to use. The defaults work well for most people. With Nextcloud Bookmarks, you can also enable **Count clicks** to sort your bookmarks by how often you open them in the Bookmarks app.

## Good to know

- Supported links: `http(s):`, `ftp:` and `javascript:`. Other links are ignored and left alone.
- The order of your bookmarks is kept.
- End-to-end encryption is not available with this method.

**Next:** [Set up floccus on your other browsers and devices](/guides#second-device) with the same settings.
