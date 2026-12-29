# Implementation guide: Enterprise ITSM Incident Management

Do the [common setup](../../docs/common-setup.md) first.

## Steps
1. Confirm the Incident application is available (it is part of the base platform)
2. Create the Business Rule, Client Script, Script Include and UI Policy from `src/`
3. Test with two users: one with `itil`, one with no role

## Components: where to create them
| File | Where and when it runs |
|---|---|
| [validate_resolution.js](src/business-rules/validate_resolution.js) | Business Rule ; Table: incident ; When: before ; Insert, Update ; Order: 100 ; Filter: State changes to Resolved |
| [IncidentUtilsAjax.js](src/script-includes/IncidentUtilsAjax.js) | Script Include ; Name: IncidentUtilsAjax ; Client callable: true ; Accessible from: This application scope only |
| [vip_caller_warning.js](src/client-scripts/vip_caller_warning.js) | Client Script ; Table: incident ; Type: onChange ; Field: caller_id |
| [ui_policy.md](src/scripts/ui_policy.md) | UI Policy |

## Flow Designer
Optional flow: trigger *Record Created* on Incident where Priority = 1; action *Send Email* to the assignment group manager. Activate and test with the Flow test button.

## Security
Use the native incident ACLs. Do not weaken them. Check that a user without `itil` can see only their own incidents.

## Error handling
Read messages shown on the form, then System Logs > System Log > All. Use Script Debugger for server scripts and the browser console for client scripts.
