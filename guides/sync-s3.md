Floccus can store your bookmarks in a file in an S3 bucket. This works with Amazon S3 as well as any S3-compatible storage, e.g. Cloudflare R2, Backblaze B2, Wasabi, Hetzner Object Storage, MinIO or Garage. S3 sync is available since floccus v5.13.

> **Before you start:** Turn off your browser's built-in bookmark sync (e.g. Firefox Sync or Chrome Sync) and any other bookmark sync extension on this device. If two sync tools change the same bookmarks, you will likely end up with duplicates.

## Before you start

1. Create a bucket with your storage provider. Floccus will not create the bucket for you, it has to exist already. Don't make the bucket public, floccus doesn't need that. You also don't need to configure CORS for the bucket.
2. Create an access key for floccus. You will get an **access key ID** and a **secret access key**. It's a good idea to create a dedicated key that can only access this one bucket. Floccus needs permission to list the bucket and to read, write and delete objects in it (on Amazon S3 these are `s3:ListBucket`, `s3:GetObject`, `s3:PutObject` and `s3:DeleteObject`).
3. Find out the endpoint URL and the region of your bucket. Here are the values for some common providers:

| Provider | Endpoint URL | Region | Path-style URLs |
|---|---|---|---|
| Amazon S3 | `https://s3.REGION.amazonaws.com` | e.g. `eu-central-1` | on or off |
| Cloudflare R2 | `https://ACCOUNT_ID.r2.cloudflarestorage.com` | `auto` | on |
| Backblaze B2 | `https://s3.REGION.backblazeb2.com` | e.g. `eu-central-003` | on or off |
| Wasabi | `https://s3.REGION.wasabisys.com` | e.g. `eu-central-1` | on or off |
| Hetzner Object Storage | `https://LOCATION.your-objectstorage.com` | e.g. `fsn1` | on or off |
| MinIO, Garage and other selfhosted servers | The URL of your server, e.g. `https://s3.example.com` | The region configured on your server, otherwise `us-east-1` (MinIO) or `garage` (Garage) | on |

## Setting up the profile

1. Open the floccus panel and create a new profile.
2. Under "How do you want to sync?", select **S3 bucket** and click "Continue".
3. Optionally, give the profile a label, e.g. "Personal bookmarks".
4. Under "Which server do you want to sync to?", enter the **S3 endpoint URL**. This is the URL of your S3 service *without* the bucket name, e.g. `https://s3.eu-central-1.amazonaws.com`. The URL must start with https:// (or http:// for a local server).
5. Enter the **Region** your bucket is in. Use `auto` for Cloudflare R2 and `us-east-1` if your provider doesn't use regions.
6. Enter the name of your **Bucket**. Only enter the name, without any slashes.
7. Choose whether to **Use path-style URLs**. With path-style URLs floccus accesses your bucket at `ENDPOINT/BUCKET`, otherwise at `BUCKET.ENDPOINT`. Most selfhosted S3 servers need path-style URLs, so leave this on if you're unsure.
8. Enter your **Access key ID** and **Secret access key**.
9. If you'd like to encrypt your bookmarks before they are stored in your bucket, set a **passphrase**. If you leave it empty, your bookmarks won't be encrypted. Use the same passphrase on all your devices.
10. When you click "Continue", floccus checks that it can reach your bucket with the details you provided. If this fails, see the troubleshooting tips below.
11. Under "Which Folders do you want to sync?", enter the key of the **bookmarks file** in the bucket (by default `bookmarks.xbel` in the root of the bucket). You can also put it in a "folder" by entering a path like `personal_stuff/bookmarks.xbel`, but don't start or end it with a slash. Then choose the **file format**: XBEL (recommended) or HTML (experimental).
12. In the browser, choose the **bookmarks folder** to sync by clicking the folder icon. It's a good idea to choose a dedicated folder, so you don't sync anything you don't want synced. Instead of a folder, you can also [sync your open tabs](/guides#tabs). The Android and iOS app skip this step.
13. Under "How do you want syncing to work?", choose when floccus should sync and which [sync strategy](/guides#strategies) to use. The defaults work well for most people.

## Good to know

- Supported links: `http(s):`, `ftp:`, `data:`, `file:`, `javascript:` and browser-internal links like `chrome://` (the latter only between Chromium-based browsers).
- The order of your bookmarks is kept.
- End-to-end encryption is optional: set a passphrase to use it.
- While syncing, floccus creates a lock file next to your bookmarks file (e.g. `bookmarks.xbel.lock`) to prevent two devices from syncing at the same time. It's deleted again when the sync is finished. Make sure that no lifecycle rules delete or archive your bookmarks file, and don't enable object lock for the bucket, as floccus needs to be able to overwrite and delete its files.

## Troubleshooting

* **The bucket does not exist:** Check the bucket name, the endpoint URL and the region. Also make sure the endpoint URL doesn't contain the bucket name already. If you're using a selfhosted server, try turning on path-style URLs.
* **Authentication failed:** Check your access key ID and secret access key and make sure the key is allowed to access the bucket.
* **The bucket is located in a different region:** Floccus will tell you which region the bucket is in. Enter that region and try again.
* **Network error:** Check that the endpoint URL is correct and reachable from your device. If you're using a selfhosted server with a self-signed certificate, your browser or phone needs to trust that certificate.

**Next:** [Set up floccus on your other browsers and devices](/guides#second-device) with the same settings.
