Sync your bookmarks with [Karakeep](https://karakeep.app), an open source bookmark manager that you host yourself. You can then also browse and search your bookmarks in Karakeep's web app.

> **Before you start:** Turn off your browser's built-in bookmark sync (e.g. Firefox Sync or Chrome Sync) and any other bookmark sync extension on this device. If two sync tools change the same bookmarks, you will likely end up with duplicates.

## Before you start

Create an **API key** for floccus in the Karakeep settings. Floccus can't log in with your account password. If your Karakeep version supports API key scopes, you don’t need “Full access”: choose “Limited scopes”, set “Bookmarks” and “Lists” to “Read/write” and leave everything else at “None”.

If you see "Failed to connect to your Karakeep server" during setup, update floccus to **5.15.0 or later**. If you can't update yet, also set "User account" to "Read". Older versions need this permission to test the connection, but not to sync bookmarks.

## Setting up the profile

1. Open the floccus panel and create a new profile.
2. Under "How do you want to sync?", select **Karakeep** and click "Continue".
3. Optionally, give the profile a label, e.g. "Personal bookmarks".
4. Under "Which server do you want to sync to?", enter the **URL of your Karakeep server**, e.g. `https://karakeep.example.com`, and the **API key** you created.
5. Under "Which Folders do you want to sync?", enter the name of the **list** to sync with (by default "Floccus"). All your bookmarks and folders will be stored in this list, and only links in this list will be synced with your browser.
6. In the browser, choose the **bookmarks folder** to sync by clicking the folder icon. It's a good idea to choose a dedicated folder, so you don't sync anything you don't want synced. Instead of a folder, you can also [sync your open tabs](/guides#tabs). The Android and iOS app skip this step.
7. Under "How do you want syncing to work?", choose when floccus should sync and which [sync strategy](/guides#strategies) to use. The defaults work well for most people.

## Good to know

- Supported links: `http(s):` only. Other links are ignored and left alone.
- Karakeep doesn't keep the order of your bookmarks, so they may be re-sorted after syncing.
- End-to-end encryption is not available with this method.

**Next:** [Set up floccus on your other browsers and devices](/guides#second-device) with the same settings.
