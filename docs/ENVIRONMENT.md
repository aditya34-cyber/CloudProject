# Environment Variables

| Variable               | Where     | Required | Notes                                     |
|------------------------|-----------|----------|-------------------------------------------|
| `NODE_ENV`             | api       | yes      | `development` \| `test` \| `production`   |
| `PORT`                 | api       | yes      | default `4000`                            |
| `MONGO_URI`            | api       | yes      | Mongo Atlas SRV string                    |
| `JWT_ACCESS_SECRET`    | api       | yes      | ≥ 32 chars random                         |
| `JWT_REFRESH_SECRET`   | api       | yes      | ≥ 32 chars random, **different** from above |
| `ACCESS_TOKEN_TTL`     | api       | no       | default `15m`                             |
| `REFRESH_TOKEN_TTL`    | api       | no       | default `7d`                              |
| `CORS_ORIGIN`          | api       | yes      | comma-separated allow-list                |
| `RATE_LIMIT_WINDOW_MS` | api       | no       | default `900000`                          |
| `RATE_LIMIT_MAX`       | api       | no       | default `100`                             |
| `SMTP_*`               | api       | no       | for email verification / reset            |
| `S3_*`                 | api       | no       | for file uploads                          |
| `NEXT_PUBLIC_API_URL`  | web       | yes      | absolute URL to API `/api/v1`             |

Generate secrets with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```
