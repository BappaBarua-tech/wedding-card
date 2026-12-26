# Wedding RSVP Security Specification

## 1. Data Invariants
1. **Strict Guest Submission Shape**: Every RSVP document created at `/rsvps/{rsvpId}` MUST contain exactly the 7 required keys: `guestName`, `contact`, `guestsCount`, `attendance`, `events`, `message`, `createdAt`. Shadow/unknown keys are forbidden.
2. **PII Protection**: Because `guestName`, `contact` (email/phone), and `message` constitute Personally Identifiable Information, unauthenticated visitors and non-admin signed-in users MUST NOT be able to `get`, `list`, `update`, or `delete` any document in `/rsvps`.
3. **Verified Host Admin Only**: Only the verified host admin email (`santubarua77603@gmail.com` with `email_verified == true`) or a user with a document in `/admins/{uid}` may read, list, or delete RSVP records.
4. **Attendance & Guest Count Consistency**: `attendance` must be `'accept'` or `'decline'`. When `'decline'`, `guestsCount` must be `0`. When `'accept'`, `guestsCount` must be an integer between `1` and `10`.
5. **Path Variable Hardening**: `rsvpId` must match `^[a-zA-Z0-9_\-]+$` and be at most `128` characters.
6. **Temporal Integrity**: `createdAt` must strictly equal `request.time` (server timestamp).

## 2. The "Dirty Dozen" Attack Payloads
1. **Shadow Field Injection**: `{ guestName: "Test", contact: "a@b.com", guestsCount: 2, attendance: "accept", events: [], message: "", createdAt: "<serverTime>", isAdmin: true }` → `PERMISSION_DENIED`
2. **Oversized Guest Name**: `guestName` length > 120 chars → `PERMISSION_DENIED`
3. **Oversized Message (Denial of Wallet)**: `message` length > 1000 chars → `PERMISSION_DENIED`
4. **Client Timestamp Forgery**: `createdAt` set to client date instead of `request.time` → `PERMISSION_DENIED`
5. **Invalid Attendance Enum**: `attendance: "maybe"` → `PERMISSION_DENIED`
6. **Excessive Party Size**: `attendance: "accept", guestsCount: 500` → `PERMISSION_DENIED`
7. **Inconsistent Decline Count**: `attendance: "decline", guestsCount: 3` → `PERMISSION_DENIED`
8. **Unbounded Events Array**: `events` array length > 4 → `PERMISSION_DENIED`
9. **Bad Event Element Type**: `events: [12345]` → `PERMISSION_DENIED`
10. **ID Poisoning**: Creating `/rsvps/invalid$id!with/junk` or >128 chars → `PERMISSION_DENIED`
11. **Unauthenticated PII Read/List**: `getDoc` / `getDocs` on `/rsvps` without verified host admin auth → `PERMISSION_DENIED`
12. **Spoofed Unverified Admin Email**: Auth token with `email == 'santubarua77603@gmail.com'` and `email_verified == false` reading `/rsvps` → `PERMISSION_DENIED`
