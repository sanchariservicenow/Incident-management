# Step-by-step configuration

Do this in **your** Personal Developer Instance. These steps expand the original implementation guide. They do not prove the application works until you test it.

## Common setup
1. Request a free PDI at https://developer.servicenow.com and sign in as admin.
2. Note your release name. State values and plugin availability can differ by release.
3. These materials use global scope and `u_` names, as the source does.
4. Create update set `STU_01` and make it current before you build.
5. ACL edits need the elevated `security_admin` role.
6. Export your update set often. PDIs hibernate.

## Original implementation guide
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


## Copy-paste script examples
Paste each script into the record type named in its header. After pasting, save the record and run the test cases. If your release rejects a field name or state value, record the difference. Do not invent a passing result.

### `src/business-rules/validate_resolution.js`

Copy this source into the ServiceNow record named in the file header. Syntax was checked. It has not been run in a ServiceNow instance.

```javascript
/*
 * Business Rule | Table: incident | When: before | Insert, Update | Order: 100 | Filter: State changes to Resolved
 */
(function executeRule(current, previous) {
    var notes = String(current.close_notes || '').trim();
    if (current.close_code.nil() || notes.length < 20) {
        gs.addErrorMessage('Resolution code and resolution notes (at least 20 characters) are required.');
        current.setAbortAction(true);
    }
})(current, previous);
```

### `src/client-scripts/vip_caller_warning.js`

Copy this source into the ServiceNow record named in the file header. Syntax was checked. It has not been run in a ServiceNow instance.

```javascript
/*
 * Client Script | Table: incident | Type: onChange | Field: caller_id
 */
function onChange(control, oldValue, newValue, isLoading) {
    if (!newValue) {
        return;
    }
    g_form.hideFieldMsg('caller_id', true);
    var ga = new GlideAjax('IncidentUtilsAjax');
    ga.addParam('sysparm_name', 'isVipCaller');
    ga.addParam('sysparm_user_id', newValue);
    ga.getXMLAnswer(function(answer) {
        if (answer === 'true') {
            g_form.showFieldMsg('caller_id', 'VIP caller: handle with priority.', 'info');
        }
    });
}
```

### `src/script-includes/IncidentUtilsAjax.js`

Copy this source into the ServiceNow record named in the file header. Syntax was checked. It has not been run in a ServiceNow instance.

```javascript
/*
 * Script Include | Name: IncidentUtilsAjax | Client callable: true | Accessible from: This application scope only
 */
var IncidentUtilsAjax = Class.create();
IncidentUtilsAjax.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
    isVipCaller: function() {
        var user = new GlideRecordSecure('sys_user');
        if (user.get(this.getParameter('sysparm_user_id'))) {
            return user.getValue('vip') == '1' ? 'true' : 'false';
        }
        return 'false';
    },
    type: 'IncidentUtilsAjax'
});
```

### `src/scripts/ui_policy.md`

```
# UI Policy

Table: incident. Condition: State is Resolved. Reverse if false: true.
UI Policy Actions: close_code Mandatory = True; close_notes Mandatory = True.
```


## Sample data
Load sample files only after the referenced groups, users or CIs exist in your instance. The sample files use fictitious values.

## What you must do yourself
- Create the records in the instance
- Confirm each positive and negative test
- Capture screenshots
- Write what failed and what you changed
