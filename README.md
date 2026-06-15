# ReachAI

Production-ready AI-native Mini CRM for the Xeno Engineering Internship Assignment.

## Applications

- `frontend-nextjs` - Next.js App Router frontend.
- `crm-service` - Spring Boot CRM API on port `8080`.
- `channel-service` - Spring Boot async channel simulator on port `8081`.

## Architecture

```text
Next.js Frontend
  -> CRM Service
  -> PostgreSQL

CRM Service
  -> Channel Service
  -> Webhook Callback
  -> CRM Analytics
```

## Prerequisites

- Node.js 20+
- Java 21
- Maven wrapper included in both services
- PostgreSQL database named `reachai`
- Optional: `OPENAI_API_KEY` for live AI generation. Without it, ReachAI uses deterministic local AI fallbacks so the demo still works.

## Environment

Copy `.env.example` and set the values for your machine.

Frontend:

```bash
NEXT_PUBLIC_CRM_API_URL=http://localhost:8080
```

CRM service:

```bash
OPENAI_API_KEY=your_openai_key
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
CHANNEL_SERVICE_URL=http://localhost:8081
```

Channel service:

```bash
CRM_RECEIPTS_URL=http://localhost:8080/receipts
```

## Run

Start PostgreSQL and create the database:

```sql
CREATE DATABASE reachai;
```

Start CRM:

```bash
cd crm-service
./mvnw spring-boot:run
```

Start channel service:

```bash
cd channel-service
./mvnw spring-boot:run
```

Start frontend:

```bash
cd frontend-nextjs
npm run dev
```

Open `http://localhost:3000`.

## Docker Run

Run the full stack locally:

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:3000`
- CRM service: `http://localhost:8080`
- Channel service: `http://localhost:8081`
- PostgreSQL: `localhost:5432`

## Deploy

This repo includes:

- `frontend-nextjs/Dockerfile`
- `crm-service/Dockerfile`
- `channel-service/Dockerfile`
- `docker-compose.yml`
- `render.yaml`

### Render Blueprint

1. Push this repository to GitHub.
2. In Render, choose **New > Blueprint**.
3. Select the repo and use `render.yaml`.
4. Add `OPENAI_API_KEY` on `reachai-crm-service`.
5. After deployment, confirm the generated service URLs. If Render changes the slugs, update:
   - `NEXT_PUBLIC_CRM_API_URL` on `reachai-frontend-nextjs`
   - `CHANNEL_SERVICE_URL` on `reachai-crm-service`
   - `CRM_RECEIPTS_URL` on `reachai-channel-service`
   - `CORS_ALLOWED_ORIGINS` on both backend services

The expected public URL is the frontend service URL, for example:

```text
https://reachai-frontend-nextjs.onrender.com
```

### Alternative Deployment

You can also deploy each Dockerfile to Railway, Fly.io, or Google Cloud Run:

1. Create a managed PostgreSQL database named `reachai`.
2. Deploy `crm-service` with `SPRING_DATASOURCE_URL`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `CHANNEL_SERVICE_URL`, and `OPENAI_API_KEY`.
3. Deploy `channel-service` with `CRM_RECEIPTS_URL`.
4. Deploy `frontend-nextjs` with `NEXT_PUBLIC_CRM_API_URL` pointing to the public CRM service URL.

## PDF Requirement Coverage

- Data ingestion: `POST /customers`, `POST /customers/upload`, `POST /orders`.
- Shopper segmentation: `POST /segments/generate` parses natural language into spend, inactivity, and city rules.
- AI-native campaign creation: `POST /campaigns/generate` returns segment, audience, channel, message, and reasoning.
- Personalized communication send: `POST /campaigns/{id}/send` sends through the separate channel service and supports optional audience filters.
- Channel-service lifecycle: async callbacks simulate `DELIVERED`, `OPENED`, `READ`, `CLICKED`, `CONVERTED`, and `FAILED`.
- Analytics: `GET /analytics` and `GET /analytics/insights`, plus dashboard and charts in the UI.
- Deployment: Dockerfiles, `docker-compose.yml`, and `render.yaml`.
- Product boundary: this is a shopper engagement CRM, not a sales pipeline/support CRM.

## Tradeoffs

- Segment matching is rule-based after AI parsing. At larger scale, this should move from in-memory filtering to SQL specifications or a query planner.
- Channel delivery simulation is intentionally simple. A production version would add retry queues, idempotency keys, event ordering, and dead-letter handling.
- OpenAI is optional so the demo works without secrets. With `OPENAI_API_KEY`, the CRM calls the OpenAI API; otherwise deterministic local fallbacks keep the app usable.
- Analytics are aggregate-first for the assignment scope. Campaign-level drilldowns would be the next useful product layer.

## Walkthrough Video Structure

- Product intro: ReachAI helps marketers decide who to reach, what to say, and which channel to use.
- Functional demo: upload/create customers, generate a segment, generate a campaign, send it, then show analytics updating from callbacks.
- Architecture: frontend -> CRM -> PostgreSQL, and CRM -> channel-service -> receipt callback -> analytics.
- Code walkthrough: show `CampaignService`, `AiService`, `CallbackService`, and the React Query frontend screens.
- AI-native workflow: explain how AI assists campaign/segment generation and how the build used AI while still reviewing and owning the code.

## Key APIs

- `POST /customers`
- `GET /customers`
- `POST /customers/upload`
- `POST /orders`
- `GET /orders`
- `GET /campaigns`
- `GET /campaigns/recent`
- `POST /campaigns/create`
- `POST /campaigns/generate`
- `POST /campaigns/{id}/send`
- `POST /segments/generate`
- `POST /receipts`
- `GET /analytics`
- `GET /analytics/insights`
- `POST /channel/send`

## CSV Upload

`POST /customers/upload` accepts a multipart file named `file`.

Expected columns:

```csv
name,email,phone,city,totalSpent,lastOrderDate
Riya Sharma,riya@example.com,9999999999,Mumbai,7200,2026-03-01
```

## Verification

The following checks were run successfully:

```bash
cd crm-service && ./mvnw.cmd -q -DskipTests compile
cd channel-service && ./mvnw.cmd -q -DskipTests compile
cd frontend-nextjs && npm run build
```
