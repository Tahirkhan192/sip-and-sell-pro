# Staff Active and Inactive Records

## What will change
- Add separate Active and Inactive views in Staff Management, with staff status controls instead of deleting a member.
- Keep inactive members, their salary/payment/Katha records, POS history, and staff details available for review and reactivation.
- Stop inactive members from appearing in daily attendance and bulk attendance actions.
- Default inactivation to the current business date; preserve salary and monthly P&L before that date while stopping later accrual.

## Technical details
- Add a nullable `inactive_since` date to the existing staff record in Lovable Cloud and the local/offline schema, with an upgrade for existing local data.
- Update the staff salary calculator and monthly report accrual to count inactive days as non-present, without changing the existing salary formulas or rewriting prior records.
- When a member is reactivated, preserve their inactive interval as absent attendance days so later recalculations keep that period excluded.
- Add focused tests for the inactive-date cutoff and verify the Active/Inactive workflow and historical month values.

## Not included
- No staff deletion, payment, POS, or Katha behavior changes beyond keeping inactive staff out of attendance controls.
- No changes to unrelated modules or existing salary rates/formulas.