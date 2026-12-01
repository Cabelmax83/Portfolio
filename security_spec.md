# Security Specification — Portfolio CMS (Maxence Cabellan)

## 1. Data Invariants
1. Public portfolio visitors may ONLY read the published CMS documents (`/site_content/general` and `/site_content/projects`) and the startup probe (`/test/connection`). Collection `list` queries are completely disabled.
2. Only the verified portfolio owner (`maxencecabellan@gmail.com` with `email_verified == true`, or a verified UID present in `/admins/{uid}`) may create or update CMS documents.
3. Unauthenticated users or signed-in users with any other email receive `PERMISSION_DENIED` on all CMS writes.
4. No client may write to `/admins/{uid}` or `/test/{docId}`, preventing privilege escalation.
5. Every CMS write enforces strict top-level key allowlists (`hasAll` + `hasOnly` + `affectedKeys().hasOnly(...)`), `updatedBy == request.auth.uid`, server timestamp `updatedAt == request.time`, and bounded sizes on every string and array.

## 2. Dirty Dozen Payloads (Verified Denied)
1. Unauthenticated `setDoc` on `/site_content/projects` -> `PERMISSION_DENIED`.
2. Signed-in non-owner user (`attacker@gmail.com`, `email_verified: true`) updating `/site_content/general` -> `PERMISSION_DENIED`.
3. Spoofed owner email (`maxencecabellan@gmail.com`, `email_verified: false`) updating `/site_content/projects` -> `PERMISSION_DENIED`.
4. Admin user inserting shadow field (`isSuperAdmin: true`) into `/site_content/general` -> `PERMISSION_DENIED`.
5. Admin user writing arbitrary document ID `/site_content/arbitrary` -> `PERMISSION_DENIED`.
6. Admin user forging `updatedBy` to another UID -> `PERMISSION_DENIED`.
7. Admin user supplying client-forged timestamp `updatedAt` instead of `request.time` -> `PERMISSION_DENIED`.
8. Admin user attempting to delete `/site_content/general` -> `PERMISSION_DENIED`.
9. Signed-in user attempting to self-grant admin by writing `/admins/{uid}` -> `PERMISSION_DENIED`.
10. Unauthenticated user listing `/site_content` collection (`getDocs(collection(db, 'site_content'))`) -> `PERMISSION_DENIED`.
11. Admin user sending oversized `projects` array (> 16 items) or oversized image string (> 350,000 chars) -> `PERMISSION_DENIED`.
12. Unauthenticated user writing to `/test/connection` -> `PERMISSION_DENIED`.
