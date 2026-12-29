# Functional requirements

## Requirements from the source project
1. Users can create and update incidents on `incident`
2. Priority comes from the native Impact x Urgency lookup, never set by script
3. Resolving requires a resolution code and resolution notes of 20+ characters
4. Agents see a warning when the caller is VIP

## Limitations stated in the source
- Does not replace a full ITSM process (major incident, on-call)
- Priority matrix depends on the instance's data lookup rules

## Out of scope unless you add a tested extension
- Licensed products named in the capability class
- External systems named as advanced or D-class work
- Any result that you have not observed in your own instance
