# HELSI-7: Search on the list of doctors

**Status:** done (2026-12-27)
**Branch:** `feature/HELSI-7_add_doctors_search`

## Goal

Let users search the doctors table on `/list-of-doctors`, with an empty state, a way to clear the query, and `en` / `uk` texts. No new dependencies.

## Decisions

- **Search by first name, last name and specialty.** Email is left out: a query like `com` would match almost everyone.
- **Match the translated specialty, not the Firestore key.** Users see "Хірург", not `surgeon`. The label getter is passed in as a parameter, so the filter does not depend on `react-intl`. Only the current UI language is searched.
- **Every word of the query must match, in any order.** This covers "Last First" and "name + specialty" queries.
- **Apostrophes `'`, `’` and `ʼ` are equal**, because keyboards produce different ones for names like Мар'яна.
- **No debounce.** The list is already in memory and typing sends no requests.
- **The empty message is hidden while `doctorsList` is empty**, because the context cannot tell "loading" from "no doctors".

## Done

- `src/utils/filterDoctors.ts`: pure filter function
- `src/utils/filterDoctors.test.ts`: 26 tests; six deliberate breakages of the filter were all caught
- `src/pages/ListOfDoctors/ListOfDoctors.tsx`: search field, clear button, empty state
- `src/languages/en.json`, `src/languages/uk.json`: 4 `doctors-search-*` keys
- `npm test` (53 passed), `npm run lint` and `npm run build` pass

## Next

- Push the branch and open a PR.
- No browser check is recorded. To check: search in both languages, switching language with an active query, the clear button, the empty state.

## Known issues

None known in the search itself.

## Follow-ups

Found while reading the code; all existed before this ticket.

- [ ] **Rejected applicants are listed as doctors.** `processApprovalStatus` sets `role: 'doctor'` for any status, and `fetchAllDoctors` filters by role only. Found by reading the code, not reproduced.
- [ ] The `Reject` button in the table only calls `console.log`.
- [ ] `ProfileContext` has no loading state: `doctorsList` starts as `[]`, so the `<Loader />` branch in `ListOfDoctors` never runs.
- [ ] The table has a hardcoded `aria-label="simple table"`; it should be translated.
- [ ] In `uk.json`, the values of `cancel`, `specialty` and `list-of-doctors` start with a Latin "C" instead of the Cyrillic "С".
- [ ] `isDoctorProfile` is duplicated in `HeroSection`, `DoctorsSection` and `DoctorsBySpecialty`.
