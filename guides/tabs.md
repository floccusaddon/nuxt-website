Instead of a bookmarks folder, floccus can sync your open browser tabs. This lets you continue where you left off on another device, or get your tabs back after a crash.

## Setting it up

1. Create a new profile with the sync method of your choice, as described in its guide.
2. When floccus asks which bookmarks folder to sync, choose **Browser tabs** instead of a folder.
3. Choose when floccus should sync and which [sync strategy](/guides#strategies) to use. See the recommended setups below.
4. Do the same on your other browsers, with the same server settings.

## What gets synced

- Each browser window is synced as a folder, and each tab as a bookmark in it.
- Tab groups (since floccus v5.6) are synced as folders inside the window's folder, in browsers that support tab groups. Browsers without tab groups put those tabs directly in the window.
- Private (incognito) windows are never synced.
- Firefox can't open some kinds of links in a tab, e.g. `about:`, `file:`, `data:` and `chrome:` links. Floccus leaves such tabs out in Firefox.

## Recommended setups

### Merge (default)

All devices merge their open tabs. Opening or closing a tab on one device opens or closes it on the others as well. This works best if you only use one device at a time.

### Back up one device's tabs

On the device whose tabs you want to keep, set the sync strategy to "Always upload local changes and undo changes from other browsers". Floccus then keeps the open tabs of this device on the server. When you need them on a different device, or after a crash, choose "Pull down once" from the profile's dropdown in the floccus panel on that device.

Be careful when you use this on more than one device: each one overwrites the tabs that the others uploaded. If a browser starts with an empty window after a crash, it may also upload that empty window and overwrite your saved tabs, so it's a good idea to disable change-based synchronization for this profile.

### Move your tabs by hand

Disable change-based synchronization and the sync interval for the profile, so floccus only syncs when you tell it to. When you want to switch devices, choose "Push up once" on the device you're leaving and "Pull down once" on the device you're switching to. All your tabs are now on the new device.

## Mixing tabs and bookmarks

You can sync your tabs to a folder on the server, and sync the whole server, including that folder, with your browser bookmarks in a second profile. Your synced tabs then also show up as bookmarks.

This has some downsides:

- Every page you open appears as a bookmark after the next sync, so you can't tell which pages you actually bookmarked.
- With Nextcloud Bookmarks, pages that are both open in a tab and bookmarked show up as duplicates.
