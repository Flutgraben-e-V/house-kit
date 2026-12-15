---
'@flutgraben/house-kit': patch
---

The next-intl pin rises from 4.13.4 to 4.17.3 (2026-12-15). It closes a bypass of path checks in the proxy (GHSA-xccw-x2vr-f6qm) and the denial-of-service and open-redirect findings fixed in 4.16.3. Build-host check: it brings `@swc/core` 1.16 and `@parcel/watcher` 2.6, whose Linux binaries need glibc 2.14, below Hostinger's 2.28; flutgraben-app builds and starts with it on AlmaLinux 8. A project on this kit raises its own next-intl in the same change.

`house-kit check` reads the pre-push hook from the repository's root, not from the folder it runs in, so an app inside a workspace (`pnpm --filter <app> check:kit`) is no longer reported as having no hook.
