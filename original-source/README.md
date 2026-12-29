# Project 01: Enterprise ITSM Incident Management

A service desk needs incidents logged consistently, prioritised by impact and urgency, and resolved with proper notes.

> **Status:** example code, syntax-checked only. It has **not** been run or tested in a ServiceNow instance. Record your own results.

**MVP:** Mandatory-field and resolution validation on the standard Incident table, plus a caller VIP warning.

**Capability class:** A (Incident, priority lookup, notifications) + B (validation scripts).
(A native, B custom, C licensed, D external. See [the legend](../../docs/common-setup.md).)

## Documents
| File | Content |
|---|---|
| [requirements.md](requirements.md) | Requirements and limitations |
| [architecture.md](architecture.md) | Diagrams |
| [data-model.md](data-model.md) | Tables, fields, relationships |
| [implementation-guide.md](implementation-guide.md) | Build steps and security |
| [test-cases.md](test-cases.md) | Positive and negative tests |
| [interview-questions.md](interview-questions.md) | Practice questions |
| [resume-bullets.md](resume-bullets.md) | Example bullets |
| [screenshots/](screenshots/README.md) | Evidence checklist |

## Demonstration (5 minutes)
1. State the business problem.
2. Show the data model.
3. Run one positive test: Create incident with impact 1, urgency 1.
4. Run one negative test: Resolve with empty notes.
5. Explain one script and one limitation.
