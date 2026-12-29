# Data model: Enterprise ITSM Incident Management

| Table | Type | Fields |
|---|---|---|
| `incident` | Native | short_description (String), caller_id (Reference sys_user), impact (Integer), urgency (Integer), priority (Integer), state (Integer), close_code (Choice), close_notes (String) |
| `sys_user` | Native | vip (True/False) |

## Relationships
```mermaid
erDiagram
  sys_user ||--o{ incident : "calls"
  sys_user_group ||--o{ incident : "is assigned"
```

