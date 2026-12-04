<img src="../floccus_schema.png" alt="Floccus connects your browsers and devices through a sync method of your choice" style="max-width: 100%; width: 600px;" />

Floccus keeps the bookmarks in all your browsers and devices in sync. It isn't a bookmark manager: you keep adding, sorting and cleaning up bookmarks in your browser, like you always have. Floccus syncs your browser's own bookmarks in the background and stays out of the way.

## How it works

Your browsers can't talk to each other directly, so floccus needs a place in between that all your devices can reach. This can be a file in your Google Drive, Dropbox, an S3 bucket, a WebDAV server or a Git repository, or a bookmark manager like Nextcloud Bookmarks, Linkwarden or Karakeep. Floccus doesn't run a server of its own, so you decide who stores your bookmarks. With Google Drive, Dropbox, S3 and WebDAV, you can also encrypt them so that only your devices can read them.

On each device, you create a floccus **profile**. A profile connects a bookmarks folder in your browser (or your open tabs) with that place on the server. When you add, change, move or delete a bookmark, floccus uploads the change and downloads the changes made on your other devices. By default, the browser extension syncs whenever your bookmarks change and every 15 minutes. You can also have it sync when the browser starts.

The first time a profile syncs, floccus merges what's in the local folder with what's on the server, without deleting anything. After that, it syncs every change, including deletions, in both directions.

On Android and iOS, the floccus app keeps your bookmarks inside the app, because mobile browsers don't let other apps change their bookmarks.

## Getting started

1. **Pick a sync method.** If you already use Google Drive or Dropbox, that's the quickest way to start. See [Which sync method should I choose?](/guides#choose-method) for all options.
2. **Install floccus** [in your browser](/guides#install-browser) and set up your first profile with the guide for your sync method.
3. **Add your other browsers and devices** with the same settings, as described in [Add another browser or device](/guides#second-device).

Before you start, turn off your browser's built-in bookmark sync (e.g. Firefox Sync or Chrome Sync) and any other bookmark sync extension. If two sync tools change the same bookmarks, you will likely end up with duplicates.
