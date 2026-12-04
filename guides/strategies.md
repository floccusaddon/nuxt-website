The sync strategy decides what floccus does when the bookmarks in your browser and the ones on the server differ. You can set it in the profile settings under "Synchronization strategy". Each profile has its own strategy, so you can use different strategies on different devices.

## Which one should I use?

- **You want the same bookmarks everywhere and edit them on all devices:** use **Merge**. This is the default and works well for most people.
- **One device holds the master copy and the others should only follow it:** set the main device to **Push** and all other devices to **Pull**.
- **Something went wrong once and you want one side to win:** keep Merge and use **Push up once** or **Pull down once**.
- **You want to decide yourself when to sync:** enable **Only notify me about changes**.

## Merge (default)

> Synchronization strategy: "Always merge local changes with changes from other browsers (recommended)"

Floccus combines your local changes with the changes from your other devices. Additions, edits, moves and deletions from all sides end up everywhere.

## Push: always upload

> Synchronization strategy: "Always upload local changes and undo changes from other browsers"

Floccus makes the server match this browser. Changes made on other devices are overwritten on the next sync of this device.

## Pull: always download

> Synchronization strategy: "Always undo local changes and download changes from other browsers"

Floccus makes this browser match the server. Changes you make locally are undone on the next sync. This is useful for devices that should only receive bookmarks, e.g. a shared computer or a kiosk.

## Push up once and Pull down once

Sometimes you want one side to win just once, e.g. after you accidentally deleted bookmarks on one device, or when you add a device whose bookmarks are outdated. You don't need to change the strategy for this. Open the floccus panel and choose one of these from the dropdown of the profile:

- **Push up once** replaces the bookmarks on the server with the ones in this browser.
- **Pull down once** replaces the bookmarks in this browser with the ones on the server.

The profile keeps its normal strategy for all later syncs.

Both actions remove bookmarks on the side that is being replaced. If that is more than 20% of your links, the failsafe stops the sync. If you are sure, disable the failsafe in the profile settings, run the action, and enable the failsafe again. Make a backup of your bookmarks first.

## Only notify me about changes

> Enable "Only notify me about changes" in the sync behavior settings of your profile.

If you'd rather decide yourself when to sync, you can let floccus only tell you about changes. The usual triggers (changes to your local bookmarks, browser startup and the sync interval) will then only check whether there is anything to sync, instead of syncing right away.

When there are changes waiting, the profile shows "Needs sync" along with how many changes are waiting to come from the server and to go to the server, and the floccus icon gets a yellow exclamation mark badge. You can then start the sync from the floccus panel whenever it suits you.

If you also enable "Show a notification", floccus will show a system notification when the profile has changes to sync. Your browser will ask you for permission to show notifications the first time you enable this.

This option is available in the browser extension for all sync methods, but not in the floccus app for Android and iOS.
