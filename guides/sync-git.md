Store your bookmarks in a file in a Git repository, e.g. on GitHub, GitLab, Gitea or your own server. Every sync that changes something creates a commit, so you get a full history of your bookmarks.

> **Before you start:** Turn off your browser's built-in bookmark sync (e.g. Firefox Sync or Chrome Sync) and any other bookmark sync extension on this device. If two sync tools change the same bookmarks, you will likely end up with duplicates.

## Before you start

1. Create a repository for your bookmarks with your Git hosting provider. It's a good idea to make it private. The repository can be empty.
2. Create a **personal access token** with read and write access to the repository contents. Most providers don't accept your account password for Git over HTTPS, especially if you use two-factor authentication. [This discussion](https://github.com/floccusaddon/floccus/discussions/1655) has instructions for common providers.

## Setting up the profile

1. Open the floccus panel and create a new profile.
2. Under "How do you want to sync?", select **Git over HTTPS** and click "Continue".
3. Optionally, give the profile a label, e.g. "Personal bookmarks".
4. Under "Which server do you want to sync to?", enter the **repository URL**. Use the HTTPS URL (e.g. `https://github.com/you/bookmarks.git`), not the SSH URL.
5. Enter your **username** and the **access token** you created as password.
6. Under "Which Folders do you want to sync?", enter the path of the **bookmarks file** in the repository (by default `bookmarks.xbel` in the root). You can put it in a folder, e.g. `personal_stuff/bookmarks.xbel`, but all folders in the path must already exist. Then choose the **file format**: XBEL (recommended) or HTML (experimental).
7. Enter the **Git branch** to sync to (by default `main`). If the branch doesn't exist yet, floccus creates it. Make sure no branch protection rules prevent floccus from pushing to it directly.
8. In the browser, choose the **bookmarks folder** to sync by clicking the folder icon. It's a good idea to choose a dedicated folder, so you don't sync anything you don't want synced. Instead of a folder, you can also [sync your open tabs](/guides#tabs). The Android and iOS app skip this step.
9. Under "How do you want syncing to work?", choose when floccus should sync and which [sync strategy](/guides#strategies) to use. The defaults work well for most people.

## Good to know

- Supported links: `http(s):`, `ftp:`, `data:`, `file:`, `javascript:` and browser-internal links like `chrome://` (the latter only between Chromium-based browsers).
- The order of your bookmarks is kept.
- End-to-end encryption is not available with this method. Keep the repository private if you don't want others to see your bookmarks.
- If you get a 401 error, you are most likely using your password instead of an access token.

**Next:** [Set up floccus on your other browsers and devices](/guides#second-device) with the same settings.
