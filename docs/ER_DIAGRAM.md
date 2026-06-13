# ER Diagram

```text
┌────────────┐       ┌──────────────┐       ┌────────────┐
│   User     │───<───│  Membership  │───>───│ Workspace  │
└────┬───────┘       └──────────────┘       └─────┬──────┘
     │                                            │
     │ creates / assigned                         │ contains
     │                                            ▼
     │                                       ┌──────────┐
     └──────────────────────────────────────▶│   Task   │
                                             └────┬─────┘
                                                  │
                                                  ▼
                                             ┌──────────┐
                                             │ Comment  │
                                             └──────────┘
┌──────────────┐   ┌──────────────┐
│ Notification │   │ ActivityLog  │
└──────────────┘   └──────────────┘
```

| Collection      | Key fields                                                        |
|-----------------|-------------------------------------------------------------------|
| users           | email (uniq), passwordHash, role, emailVerified                   |
| workspaces      | name, slug (uniq), ownerId                                        |
| memberships     | userId + workspaceId (uniq), role                                 |
| tasks           | workspaceId, title, status, priority, assigneeId, dueDate, tags[] |
| comments        | taskId, authorId, body                                            |
| notifications   | userId, type, payload, readAt                                     |
| activity_logs   | workspaceId, actorId, action, target, meta                        |
| refresh_tokens  | userId, tokenHash (uniq), expiresAt, revokedAt                    |
