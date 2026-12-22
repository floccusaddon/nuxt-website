[Tab Stash](https://github.com/josh-berry/tab-stash) is an open source browser extension for [Firefox](https://addons.mozilla.org/en-US/firefox/addon/tab-stash/) and [Chrome](https://chromewebstore.google.com/detail/tab-stash/fakddjldnffiehnchicepjfkeaoipecm) that lets you put tabs away and open them again later. It saves your stashed tabs as ordinary bookmarks, so floccus can sync them. You can then stash tabs on one computer and open them again on another.

This is different from [syncing your open tabs](/guides#tabs) with floccus. Floccus tab sync copies the tabs you have open right now. With Tab Stash, you only sync the tabs you decided to save.

## How Tab Stash stores your tabs

Tab Stash keeps everything in a bookmarks folder called **Tab Stash**. It creates that folder in **Other Bookmarks** the first time you use it. Each group of stashed tabs is a folder inside it, and each tab is a bookmark in that group:

- Other Bookmarks
  - Tab Stash
    - a group
      - a tab
      - a tab
    - another group
      - a tab

Tab Stash finds its folder by name. It uses the "Tab Stash" folder that is closest to the top of your bookmarks. That's why the folder must be called exactly "Tab Stash" on every device, and there must be only one at that level.

> **Before you start:** Turn off your browser's built-in bookmark sync (e.g. Firefox Sync or Chrome Sync) and any other bookmark sync extension on this device. Tab Stash's own docs say that these tools can create a second "Tab Stash" folder when they resolve a sync conflict.

## Option 1: Sync only your stash

Pick this option if you don't sync your other bookmarks with floccus, or if you want to keep your stash apart from them.

1. Install Tab Stash and stash a tab once, so that the "Tab Stash" folder exists.
2. In floccus, create a new profile with the sync method of your choice, as described in its guide. If you already sync bookmarks with floccus, use a different server folder or bookmarks file for this profile.
3. When floccus asks which bookmarks folder to sync, choose **Other Bookmarks › Tab Stash**.
4. Choose when floccus should sync and which [sync strategy](/guides#strategies) to use. The default, Merge, works well if you stash and open tabs on all devices.
5. Do the same on each of your other browsers, with the same server settings. Here too, install Tab Stash first so the "Tab Stash" folder exists, then pick that folder in floccus. Don't pick a folder with a different name: floccus syncs the tabs into it, but Tab Stash won't find them there.

## Option 2: Include your stash in your bookmarks

If floccus already syncs **Other Bookmarks**, or a folder that contains it, the "Tab Stash" folder is already being synced. You don't need to change anything.

On a new device, set up floccus as described in [Add another browser or device](/guides#second-device), and sync Other Bookmarks before you start using Tab Stash. The "Tab Stash" folder from your server will then show up, and Tab Stash will use it.

If you used Tab Stash on that device before, it already has its own "Tab Stash" folder. On the first sync, floccus merges folders that have the same name and are in the same place, so the two folders are merged into one. If Tab Stash still warns about multiple "Tab Stash" folders afterwards, open your browser's bookmark manager and merge them by hand until only one folder is left. Floccus then syncs the cleanup to your other devices.

## Good to know

- **Failsafe:** Your stash is often small. If you delete a big group from a small stash, you may delete more than 20% of the profile's links at once, and the failsafe will stop the sync. This is more likely with Option 1. See the [FAQ](/faq#failsafe) for how to get past it.
- **Supported links:** Some sync methods only sync certain kinds of links, e.g. Nextcloud Bookmarks, Linkwarden and Karakeep skip `file:` and browser-internal links. Stashed tabs with such links stay on their device. Check the "Good to know" section of your sync method's guide.
- **Order:** Karakeep doesn't keep the order of your bookmarks, so your groups and tabs may be re-sorted after syncing. All other sync methods keep the order.
- **Deleted items:** Tab Stash's "Deleted items" list isn't stored in bookmarks. It is only available on the device where you deleted the tab.
- **Mobile:** In the floccus app for Android and iOS, your stash shows up as a normal bookmarks folder, so you can open stashed tabs on your phone too.
