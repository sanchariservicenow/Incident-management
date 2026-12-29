# Interview questions: Enterprise ITSM Incident Management

**1. Why validate on the server if a UI Policy exists?**
UI Policies run only in the browser; imports and APIs bypass them.

**2. Difference between before and after Business Rules?**
Before changes the current record without an extra update; after is for related records.

**3. Why not use current.update() in a before rule?**
The record is saved anyway; it can cause recursion.

**4. Why GlideAjax instead of GlideRecord in a client script?**
Asynchronous, secure, does not freeze the form.

**5. Impact versus urgency?**
Impact is breadth of effect; urgency is how quickly it must be fixed.
