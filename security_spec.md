# ARJIMITRA Firestore Security Specification (Phase 0 & Red Team Audit)

## 1. Data Invariants
1. A `UserProfile` document at `/users/{userId}` can ONLY be read, created, updated, or deleted by the authenticated owner whose `request.auth.uid == userId` and `request.auth.token.email_verified == true`.
2. `uid` inside `/users/{userId}` MUST equal `userId` and `request.auth.uid`, and is immutable after creation.
3. `citizenCode` MUST match `^RFX-KA-[A-Z0-9]{6,10}$` and is immutable after creation.
4. `email` MUST match `request.auth.token.email` (`5..120` chars) so users cannot store spoofed emails.
5. `preferredLang` MUST be strictly `'en'` or `'kn'`.
6. `preferredDistrict` MUST be `<= 60` chars and match `^[a-z0-9\-]*$`.
7. `savedServiceIds` is bounded to `<= 25` entries and **every** element `0..24` must be a string (`1..80` chars) matching `^[a-zA-Z0-9_:\-]+$`.
8. `recentItemKeys` is bounded to `<= 15` entries and **every** element `0..14` must be a string (`1..100` chars) matching `^[a-zA-Z0-9_:\-]+$`.
9. `createdAt` MUST equal `request.time` on creation and remain immutable on updates; `updatedAt` MUST equal `request.time` on creation and every update.
10. No Aadhaar, PAN, password, OTP, or bank fields are permitted in the schema (`hasOnly` strictly rejects unknown shadow fields).

## 2. Adversarial Test Matrix (Expected: PERMISSION_DENIED unless marked ALLOW)
1. **Unauthenticated read/write**: `request.auth == null` on `/users/uid1`.
2. **Unverified email write**: `request.auth.token.email_verified == false` on `/users/uid1`.
3. **Cross-user PII read/update/delete**: User A (`uidA`) attempting `get`, `update`, or `delete` on `/users/uidB`.
4. **Collection scraping (`list`)**: Any user attempting `list` on `/users` (explicitly `allow list: if false;`).
5. **Identity spoofing on create**: User A creating `/users/uidA` with `uid: "uidB"` or mismatched `email`.
6. **Shadow / ghost field injection**: Creating/updating `/users/uidA` with extra field `isAdmin: true` or `aadhaarNumber: "1234..."`.
7. **Invalid `citizenCode` format**: Creating `/users/uidA` with `citizenCode: "FAKE-123"`.
8. **Immutable field mutation**: Updating `citizenCode`, `uid`, or `createdAt` after document creation.
9. **Client timestamp forgery**: Sending a past/future `createdAt` or `updatedAt` != `request.time`.
10. **Array poisoning on index >= 1**:
    - `["income-certificate", { "nested": "object" }]`
    - `["income-certificate", ["nested-array"]]`
    - `["income-certificate", 12345]`
    - `["income-certificate", "a".repeat(81)]` (oversized 2nd element)
    - `["income-certificate", "<script>alert(1)</script>"]`
    - `26` items in `savedServiceIds` or `16` items in `recentItemKeys`.
11. **Valid lists (ALLOW)**: Empty `[]`, single item, multi-item, and exact max permitted list sizes (`25` for `savedServiceIds`, `15` for `recentItemKeys`).
12. **Invalid `preferredDistrict` or `preferredLang`**: `preferredDistrict: "Bengaluru Urban!"` or `preferredLang: "fr"`.
