# Test cases: Enterprise ITSM Incident Management

Fill in the last two columns yourself.

| ID | Type | Steps | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|
| TC01 | Positive | Create incident with impact 1, urgency 1 | Priority is 1 - Critical |  |  |
| TC02 | Positive | Resolve with code and 25-character notes | Record saves as Resolved |  |  |
| TC03 | Positive | Select a VIP caller | Field message appears |  |  |
| TC04 | Negative | Resolve with empty notes | Save is blocked with error |  |  |
| TC05 | Negative | Resolve through REST with 5-character notes | Server rule rejects the update |  |  |
