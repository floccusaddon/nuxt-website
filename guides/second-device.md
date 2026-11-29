Once floccus syncs on your first browser, you can add as many other browsers and devices as you like. Each one needs its own floccus profile that points to the same place on your server.

## 1. Disable other bookmark sync tools

Before you start, turn off your browser's built-in bookmark sync (e.g. Firefox Sync, Chrome Sync or Edge Sync) for bookmarks on the new device, as well as any other bookmark sync extension. If two sync tools change the same bookmarks, you will likely end up with duplicates.

## 2. Create a profile with the same settings

On the new device, install floccus ([browser](/guides#install-browser), [Android](/guides#install-android) or [iOS](/guides#install-ios)) and create a profile with the same sync method and the same settings as on your first device:

| Sync method | These settings must match |
|---|---|
| Nextcloud Bookmarks | Nextcloud URL, account and server folder |
| Linkwarden | Linkwarden URL, account and collection |
| Karakeep | Karakeep URL, account and list |
| WebDAV | WebDAV URL, bookmarks file path, file format and passphrase |
| S3 | Endpoint, region, bucket, bookmarks file path, file format and passphrase |
| Google Drive, Dropbox | Account, bookmarks file name, file format and passphrase |
| Git | Repository URL, branch, bookmarks file path and file format |

If you set an encryption passphrase on your first device, enter exactly the same passphrase. Leaving it empty or entering a different one leads to E030 or E034 errors.

Instead of typing everything again, you can [export your profiles](/guides#import-export) on your first browser and import them on the new one. You will then only need to pick the local folder again and, for Google Drive and Dropbox, log in again.

## 3. Choose the local folder

In the browser extension, pick the bookmarks folder on the new device that floccus should sync. (The Android and iOS app keep your bookmarks inside the app, so you can skip this step there.) The folder doesn't need to have the same name as on your first device, e.g. you can sync the "Bookmarks Bar" in Chrome with the "Bookmarks Toolbar" in Firefox.

**The easiest way to start is an empty folder.** Floccus will then simply download all bookmarks from the server.

## 4. What happens on the first sync

On the very first sync of a profile, floccus merges the bookmarks in the local folder with the ones on the server. Nothing is deleted on either side:

- Bookmarks with the same URL in folders with the same name are recognized as the same bookmark and are not duplicated.
- Bookmarks that only exist locally are uploaded, bookmarks that only exist on the server are downloaded.
- Bookmarks that are the same but sit in differently named folders on the two sides will end up in both places. You can clean these up after the first sync, and floccus will sync the cleanup to all your devices.

After the first sync, floccus remembers the state of your bookmarks and from then on syncs changes, including deletions, in both directions.

### If the failsafe kicks in

If the local folder already contains many bookmarks that aren't on the server (or the other way around), the first sync would add a large share of new bookmarks at once. Floccus' failsafe may then stop the sync with an error like "E049: Failsafe: The current sync run would increase your local links count in this profile by x%" (or E043 for the server). By default, the failsafe stops any sync that would add or delete more than 20% of your links in one go. This is a safety measure, not a bug. You can either:

- start over with an empty local folder, or
- if you are sure you want to merge both sets of bookmarks, temporarily disable the failsafe in the profile settings, sync, and enable it again.

See the [FAQ](/faq) for more on the failsafe.

### If you want one device to win

If the bookmarks on the new device are outdated and you just want to replace them with the ones from the server, choose "Pull down once" from the floccus dropdown for the first sync instead of a normal sync. If instead the new device has the correct set and the server should be replaced, choose "Push up once". Both remove bookmarks on the side that is being replaced, so the failsafe may stop them too if that is more than 20% of your links. See [Choose a sync strategy](/guides#strategies) for details.

## 5. Check the result

Open the floccus panel and check that the profile shows a successful sync. Then add a test bookmark on one device, sync, and check that it shows up on the other.

## Tips

- Make a backup of your bookmarks (e.g. an HTML export from your browser) before the first sync on a device that already has bookmarks.
- On mobile, the floccus app shows your synced bookmarks in the app itself, not in your mobile browser.
- You can set up several profiles on the same device, e.g. one for your bookmarks bar and one for a shared work folder.
