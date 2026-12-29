# Requirements: Enterprise ITSM Incident Management

## Business use case
A service desk needs incidents logged consistently, prioritised by impact and urgency, and resolved with proper notes.

## Functional requirements
1. Users can create and update incidents on `incident`
2. Priority comes from the native Impact x Urgency lookup, never set by script
3. Resolving requires a resolution code and resolution notes of 20+ characters
4. Agents see a warning when the caller is VIP

## Advanced extension
Start only after all MVP tests pass. Add one improvement that addresses a limitation below.

## Limitations
- Does not replace a full ITSM process (major incident, on-call)
- Priority matrix depends on the instance's data lookup rules
