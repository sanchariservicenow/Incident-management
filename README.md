<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-01/images/banner.png" alt="Enterprise ITSM Incident Management" width="900"></p>

# Enterprise ITSM Incident Management

![ServiceNow](https://img.shields.io/badge/Platform-ServiceNow-0b1f3a) ![ITSM](https://img.shields.io/badge/Category-ITSM-e87722) ![Foundation](https://img.shields.io/badge/Level-Foundation-1c3d66)

> **Status:** Starter project. The scripts are syntax-checked examples and have not yet been verified in a ServiceNow instance. Update this line after testing.

## Contents

- [Overview](#overview)
- [Business problem](#business-problem)
- [Features](#features)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Data model](#data-model)
- [Setup and installation](#setup-and-installation)
- [Implementation](#implementation)
- [Security](#security)
- [Sample data](#sample-data)
- [Testing and results](#testing-and-results)
- [Screenshots](#screenshots)
- [Issues and troubleshooting](#issues-and-troubleshooting)
- [Project tasks](#project-tasks)
- [Deployment](#deployment)
- [Demonstration](#demonstration)
- [Limitations and future work](#limitations-and-future-work)
- [Disclaimer](#disclaimer)

## Overview

An incident management solution on the standard ServiceNow Incident table that helps a service desk log, prioritise and resolve tickets consistently. Priority comes from the native impact and urgency lookup. Validation rules require a resolution code and at least 20 characters of resolution notes before an incident can be resolved, and agents see a warning when the caller is a VIP.

| Item | Details |
|---|---|
| Project | 01: Enterprise ITSM Incident Management |
| Category | ITSM |
| Level | Foundation |
| Platform | ServiceNow Personal Developer Instance (PDI) |
| Author | YOUR NAME |
| ServiceNow release | YOUR RELEASE |
| Repository | `servicenow-project-01-incident-management` |

## Business problem

A service desk needs incidents logged consistently, prioritised by impact and urgency, and resolved with proper notes.

### Objective

Mandatory-field and resolution validation on the standard Incident table, plus a caller VIP warning.

## Features

1. Users can create and update incidents on `incident`
2. Priority comes from the native Impact x Urgency lookup, never set by script
3. Resolving requires a resolution code and resolution notes of 20+ characters
4. Agents see a warning when the caller is VIP

## Technologies

**ServiceNow areas:** Incident Management, User administration

**Skills and tools:** Incident, Business Rules, Client Scripts, UI Policies, GlideAjax, ServiceNow Personal Developer Instance, JavaScript, Mermaid, Git and GitHub

**Capability notes:** A (Incident, priority lookup, notifications) + B (validation scripts).

_A = native platform, B = custom development, C = licensed product, D = external system._

## Architecture

### System architecture

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-01/images/system.png" alt="System architecture" width="849"></p>

### Workflow

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-01/images/workflow.png" alt="Workflow" width="292"></p>

### Data flow

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-01/images/data-flow.png" alt="Data flow" width="830"></p>

## Data model

| Table | Type | Fields |
|---|---|---|
| `incident` | Native | short_description (String), caller_id (Reference sys_user), impact (Integer), urgency (Integer), priority (Integer), state (Integer), close_code (Choice), close_notes (String) |
| `sys_user` | Native | vip (True/False) |

### Relationships

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-01/images/tables.png" alt="Table relationships" width="426"></p>

## Setup and installation

### Prerequisites

- A ServiceNow PDI from https://developer.servicenow.com with admin access
- The elevated `security_admin` role for any ACL changes
- A GitHub account

### Prepare the instance

1. Sign in to the PDI and note the release name. State values and plugin availability can differ by release.
2. Go to **System Update Sets > Local Update Sets** and create update set `STU_01`.
3. Make `STU_01` the current update set before building. The project uses global scope and `u_` names.

### Build steps

1. Confirm the Incident application is available (it is part of the base platform)
2. Create the Business Rule, Client Script, Script Include and UI Policy from `src/`
3. Test with two users: one with `itil`, one with no role

## Implementation

### Components

| File | Where and when it runs |
|---|---|
| `src/business-rules/validate_resolution.js` | Business Rule · Table: incident · When: before · Insert, Update · Order: 100 · Filter: State changes to Resolved |
| `src/script-includes/IncidentUtilsAjax.js` | Script Include · Name: IncidentUtilsAjax · Client callable: true · Accessible from: This application scope only |
| `src/client-scripts/vip_caller_warning.js` | Client Script · Table: incident · Type: onChange · Field: caller_id |
| `src/scripts/ui_policy.md` | UI Policy |

### Flow Designer

Optional flow: trigger *Record Created* on Incident where Priority = 1; action *Send Email* to the assignment group manager. Activate and test with the Flow test button.

### Source code

<details>
<summary><b>src/business-rules/validate_resolution.js</b></summary>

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

</details>

<details>
<summary><b>src/client-scripts/vip_caller_warning.js</b></summary>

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

</details>

<details>
<summary><b>src/script-includes/IncidentUtilsAjax.js</b></summary>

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

</details>

<details>
<summary><b>src/scripts/ui_policy.md</b></summary>

```text
# UI Policy

Table: incident. Condition: State is Resolved. Reverse if false: true.
UI Policy Actions: close_code Mandatory = True; close_notes Mandatory = True.
```

</details>

## Security

Use the native incident ACLs. Do not weaken them. Check that a user without `itil` can see only their own incidents.

## Sample data

Fictitious data. Create any referenced users, groups or CIs before loading it.

`sample-data/incidents.csv`

| short_description | impact | urgency | category |
|---|---|---|---|
| Email not syncing on laptop | 2 | 2 | software |
| Payroll application down | 1 | 1 | software |
| Mouse not working | 3 | 3 | hardware |

## Testing and results

The expected results describe the intended behaviour. Fill in the actual result and status after running each test in the PDI.

| ID | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC01 | Positive | Create incident with impact 1, urgency 1 | Priority is 1 - Critical | _To be filled after testing_ | Not run |
| TC02 | Positive | Resolve with code and 25-character notes | Record saves as Resolved | _To be filled after testing_ | Not run |
| TC03 | Positive | Select a VIP caller | Field message appears | _To be filled after testing_ | Not run |
| TC04 | Negative | Resolve with empty notes | Save is blocked with error | _To be filled after testing_ | Not run |
| TC05 | Negative | Resolve through REST with 5-character notes | Server rule rejects the update | _To be filled after testing_ | Not run |

### Results summary

| Total tests | Passed | Failed | Not run |
|---|---|---|---|
| 5 | 0 | 0 | 5 |

### Expected outcome

When all tests pass, the solution should meet these goals:

- Users can create and update incidents on `incident`
- Priority comes from the native Impact x Urgency lookup, never set by script
- Resolving requires a resolution code and resolution notes of 20+ characters
- Agents see a warning when the caller is VIP

**My observed outcome:** _Write two or three lines about what you saw in your instance._

## Screenshots

Save your own screenshots in the `screenshots` folder with these file names, then remove the `<!--` and `-->` around each image line.

### Update set

_Add `screenshots/01-update-set.png`_

<!-- ![Update set](screenshots/01-update-set.png) -->

### Table or form configuration

_Add `screenshots/02-configuration.png`_

<!-- ![Table or form configuration](screenshots/02-configuration.png) -->

### Script record

_Add `screenshots/03-script.png`_

<!-- ![Script record](screenshots/03-script.png) -->

### Security configuration

_Add `screenshots/04-security.png`_

<!-- ![Security configuration](screenshots/04-security.png) -->

### Positive test result

_Add `screenshots/05-positive-test.png`_

<!-- ![Positive test result](screenshots/05-positive-test.png) -->

### Negative test result

_Add `screenshots/06-negative-test.png`_

<!-- ![Negative test result](screenshots/06-negative-test.png) -->

## Issues and troubleshooting

### Common issues and fixes

| Issue | Likely cause | Fix |
|---|---|---|
| A script does not run | Wrong table, condition or trigger, or the record is inactive | Compare the record with the Components table and check that Active is ticked |
| A field or table is not found | A custom name differs from the data model | Match names exactly, including the `u_` prefix |
| A Script Include is undefined | The name or scope does not match | Use the exact name in the file header and the same scope |
| A reference field is empty | The user, group or CI does not exist | Create the referenced record first |
| A user cannot see or edit a record | Missing role or an ACL blocks access | Impersonate the user and check roles and ACLs |
| Changes are missing from the update set | `STU_01` was not current | Make it current and move or redo the changes |

### Where to look

Read messages shown on the form, then System Logs > System Log > All. Use Script Debugger for server scripts and the browser console for client scripts.

### Issues I faced

| # | Problem | Cause | Solution |
|---|---|---|---|
| 1 | _Add your issue_ | _Add the cause_ | _Add your fix_ |

## Project tasks

These tasks can also be created as GitHub Issues.

- [ ] Set up the PDI and update set
- [ ] Confirm the Incident application is available (it is part of the base platform)
- [ ] Create the Business Rule, Client Script, Script Include and UI Policy from `src/`
- [ ] Test with two users: one with `itil`, one with no role
- [ ] Run all test cases and record results
- [ ] Add screenshots and finalise the README

## Deployment

1. System Update Sets > Local Update Sets: create `STU_01` and make it current **before** building.
2. Build. Scripts and tables are captured; test data, users and groups generally are not.
3. Mark Complete, then Export to XML.
4. Review the XML for secrets or personal data before committing it here.

## Demonstration

1. State the business problem.
2. Show the data model.
3. Run one positive test: Create incident with impact 1, urgency 1.
4. Run one negative test: Resolve with empty notes.
5. Explain one script and one limitation.

## Limitations and future work

- Does not replace a full ITSM process (major incident, on-call)
- Priority matrix depends on the instance's data lookup rules

### Future work

Start only after all MVP tests pass. Add one improvement that addresses a limitation below.

## Disclaimer

This is an academic learning project built from course starter material in a ServiceNow PDI. It is not a production or client deployment. ServiceNow is a trademark of ServiceNow, Inc.
