# Test cases and expected results

Fill **Actual result** and **Pass/Fail** yourself after you run the test in your PDI. Empty cells mean the test has not been run.

| ID | Type | Steps | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|
| TC01 | Positive | Create incident with impact 1, urgency 1 | Priority is 1 - Critical |  |  |
| TC02 | Positive | Resolve with code and 25-character notes | Record saves as Resolved |  |  |
| TC03 | Positive | Select a VIP caller | Field message appears |  |  |
| TC04 | Negative | Resolve with empty notes | Save is blocked with error |  |  |
| TC05 | Negative | Resolve through REST with 5-character notes | Server rule rejects the update |  |  |

## How to record a result
1. Note the instance release.
2. Perform the steps exactly.
3. Write what the instance actually did.
4. If the result differs from the expected result, keep the failure and fix the configuration. Do not rewrite the expected result to match a failure.
