# Technical architecture

The diagrams below are the architecture diagrams supplied with this project.

# Architecture: Enterprise ITSM Incident Management

## System
```mermaid
flowchart LR
  U["User or agent"] --> UI["Form, portal or catalog"]
  UI --> L["Server logic and flows"]
  L --> DB[("ServiceNow tables")]
  L --> N["Notifications and logs"]
  SEC["Roles and ACLs"] -.-> DB
```

## Data Flow
```mermaid
flowchart LR
  I["Input"] --> V["Validate"]
  V -->|valid| P["Process"]
  V -->|invalid| E["Error message"]
  P --> T[("incident")]
  T --> R["Lists, reports, notifications"]
```

## Tables
```mermaid
erDiagram
  sys_user ||--o{ incident : "calls"
  sys_user_group ||--o{ incident : "is assigned"
```

## Workflow
```mermaid
flowchart TD
  S0["Caller reports issue"]
  S1["Incident created"]
  S2["Priority calculated"]
  S3["Agent works ticket"]
  S4["Resolve with code and notes"]
  S5["Closed"]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
  S4 --> S5
```


## Modules involved
- Incident Management
- User administration

## Technologies used
- Incident
- Business Rules
- Client Scripts
- UI Policies
- GlideAjax
- ServiceNow Personal Developer Instance
- JavaScript
- Mermaid
- Git and GitHub
