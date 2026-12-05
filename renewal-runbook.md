# Runbook: Subscription renewal dates

(Sample guideline written for testing Traceline - not a record of a real past incident.)

## Principles
- A subscription renews on its anchor day-of-month. In shorter months it renews on the last day of that month, and returns to the anchor day afterwards.
- Never derive the next renewal date from the previous renewal date alone, because any one-off adjustment then carries forward forever. Derive every renewal from the original start date.
- Do date arithmetic in UTC and compare calendar dates, not timestamps.

## Verification checklist
1. A monthly subscription started on 31 January renews on 28 February (non-leap year), then 31 March, 30 April and 31 May.
2. A monthly subscription started on 15 January renews on the 15th every month.
3. Run the nightly audit for a full quarter and confirm no billing month is skipped.
