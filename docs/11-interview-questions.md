# Interview questions and answers

These answers come from the source project materials. Practise explaining them in your own words, using what you observed in your instance.

**Why validate on the server if a UI Policy exists?**  
UI Policies run only in the browser; imports and APIs bypass them.

**Difference between before and after Business Rules?**  
Before changes the current record without an extra update; after is for related records.

**Why not use current.update() in a before rule?**  
The record is saved anyway; it can cause recursion.

**Why GlideAjax instead of GlideRecord in a client script?**  
Asynchronous, secure, does not freeze the form.

**Impact versus urgency?**  
Impact is breadth of effect; urgency is how quickly it must be fixed.

## Demonstration outline from the source README
1. State the business problem.
2. Show the data model.
3. Run one positive test: Create incident with impact 1, urgency 1.
4. Run one negative test: Resolve with empty notes.
5. Explain one script and one limitation.
