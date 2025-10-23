## Step 14: AWS Elastic Beanstalk Deployment

This document captures the configuration and changes made to deploy the backend to AWS Elastic Beanstalk (EB).

### Platform

- EB Platform: Node.js 22 running on 64bit Amazon Linux 2023
- Region: us-east-1

### Repo Files Added/Updated

- `.ebextensions/01-nodejs.config`: environment, proxy, health reporting, ALB idle timeout
- `.ebextensions/02-packages.config`: base OS packages
- `.ebextensions/03-logs.config`: tail/collect key logs
- `.ebextensions/04-nginx.config`: proxy config (legacy path)
- `.ebextensions/05-healthcheck.config`: enhanced health reporting and rolling updates
- `.platform/nginx/conf.d/proxy.conf`: Nginx upstream to Node on port 8080
- `.ebignore`: excludes non-essential files from deployment bundle
- `package.json`: added `engines` and `main` fields for Node runtime
- `src/routes/index.js`: added root route (`GET /`) that returns 200 JSON
- `src/config/database.js`: do not `process.exit(1)` on Mongo connection failure; log and continue

### Environment Variables (set via `eb setenv`)

- `NODE_ENV=production`
- `PORT=8080`
- `APP_NAME=wealth-management-backend`
- `MONGODB_URI` (Atlas connection string, includes database name and options)
- `AWS_REGION=us-east-1`
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` (consider IAM instance role in prod)
- `BEDROCK_MODEL_ID=anthropic.claude-3-sonnet-20240229-v1:0`
- `RECO_MAX_TOKENS=600`, `RECO_TEMPERATURE=0.3`

### Health Check Strategy

- Load balancer health checker hits root `/` which now returns 200 JSON.
- API health remains at `/api/health`.
- Enhanced health reporting enabled via `.ebextensions`.

### Rationale for DB Behavior Change

- Prior behavior: On MongoDB connection failure, the process exited causing EB health to go Red and redeploy loops.
- New behavior: Log failure and keep process alive so health checks pass and non-DB endpoints remain available.
- Downstream routes that require DB should handle lack of connection gracefully and return meaningful errors.

### Common Commands

```bash
eb init --profile <profile>
eb create production
eb setenv KEY=VALUE ...
eb deploy
eb status
eb logs
eb open
```

### Troubleshooting Notes

- 502/504 at `/`: ensure root route exists and app listens on `PORT` (8080) and Nginx proxies to 127.0.0.1:8080.
- MongoDB failures: verify `MONGODB_URI`, IP allowlist in Atlas, and DNS resolution.
- Permissions: EB requires S3, CodeCommit (if used), CloudFormation, IAM PassRole; using `AWSElasticBeanstalkFullAccess` is simplest during setup.





