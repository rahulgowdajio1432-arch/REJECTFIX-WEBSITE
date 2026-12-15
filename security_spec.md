# REJECTFIX Firestore Security Specification (Phase 0 & Red Team Audit)

## 1. Data Invariants
1. A `UserProfile` document at `/users/{userId}` can ONLY be read, created, updated, or deleted by the authenticated owner whose `request.auth.uid == userId` and `request.auth.token.email_verified == true`.
2. `uid` inside `/users/{userId}` MUST equal `userId` and `request.auth.uid`, and is immutable after creation.
3. `citizenCode` MUST match `^RFX-KA-[A-Z0-9]{6,10}$` and is immutable after creation.
4. `preferredLang` MUST be strictly `'en'` or `'kn'`.
5. `savedServiceIds` is bounded to at most 25 string entries (`<= 25`), and `recentItemKeys` is bounded to at most 15 string entries (`<= 15`).
6. `createdAt` MUST equal `request.time` on creation and remain immutable on updates; `updatedAt` MUST equal `request.time` on creation and every update.
7. No Aadhaar, PAN, password, OTP, or bank fields are permitted in the schema (`hasOnly` strictly rejects unknown shadow fields).

## 2. Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated read/write**: `request.auth == null` on `/users/uid1`.
2. **Unverified email write**: `request.auth.token.email_verified == false` on `/users/uid1`.
3. **Cross-user PII read**: User A (`uidA`) attempting `get` on `/users/uidB`.
4. **Collection scraping (`list`)**: Any user attempting `list` on `/users` (explicitly `allow list: if false;`).
5. **Identity spoofing on create**: User A creating `/users/uidA` with `uid: "uidB"`.
6. **Shadow / ghost field injection**: Creating/updating `/users/uidA` with extra field `isAdmin: true` or `aadhaarNumber: "1234..."`.
7. **Invalid `citizenCode` format**: Creating `/users/uidA` with `citizenCode: "FAKE-123"`.
8. **Immutable field mutation**: Updating `citizenCode`, `uid`, or `createdAt` after document creation.
9. **Client timestamp forgery**: Sending a past/future `createdAt` or `updatedAt` != `request.time`.
10. **Array DoS / unbounded list**: Sending 50 strings in `savedServiceIds` (`> 25`) or non-string first element `[123]`.
11. **Path variable poisoning**: Accessing `/users/../../etc/passwd` or ID > 128 chars (blocked by `isValidId`).
12. **Privilege escalation / invalid enum**: Setting `preferredLang: "fr"` or `fullName` > 80 chars.
