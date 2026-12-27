# CloudWise

## 1. Project overview
- Name: CloudWise
- Student: Tamanna Thakur, 2500321540204
- Problem: 2, CloudWise
- Summary: Recommends cloud models, compares monthly costs and simulates elastic scaling.

- Bonus features: break-even chart and PDF export

## 2. System parameters
Set in `lib/config.js`: target utilisation 70%, minimum 1 instance, scale-up delay 1 hour.
The rate card is in the same file.

Assumptions: SaaS and on-premise pay no storage or transfer; PaaS has no limit on instances added per hour; each on-premise server has its own purchase and upkeep cost; a breach means traffic exceeds the running capacity. For break-even, server hardware is paid upfront.

## 3. Technical architecture
```mermaid
flowchart LR
  U[Browser] --> F[Next.js pages on Vercel]
  F --> A[API routes: Vercel serverless functions]
  A --> D[(MongoDB Atlas)]
  G[GitHub] -->|auto deploy| F
```
| Layer | Service | Model | Why |
|---|---|---|---|
| Frontend | Vercel | PaaS | We supply code, Vercel runs it |
| Backend | Vercel functions | PaaS (serverless) | Scales with requests |
| Database and storage | MongoDB Atlas M0 | PaaS (managed database) | No server to manage |
| Code | GitHub | SaaS | Hosted and ready to use |

Deployment model: public cloud. The app is stateless; data is kept in Atlas.

## 4. Proof of zero cost
Vercel Hobby, MongoDB Atlas M0 and GitHub free. No card was entered and no paid plan was started.

## 5. Scaling to 800 users
Vercel adds function instances automatically. The free database is likely to fail first, through its connection and operation limits, so saving and comparing would slow down or fail. Estimates use no database. Fixes: smaller connection pools, caching, or a larger database tier.

## 6. Setup and API
Run `npm install`, copy `.env.example` to `.env.local`, fill in `MONGODB_URI`, then `npm run dev`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /health | Roll number, problem and commit |
| POST | /api/estimate | Body: traffic (24 numbers), users, storageGB, dataOutGB, needsOS, onCampus, shared |
| POST | /api/scenarios | Body: name, input (same fields as above) |

## 7. Important links
- Live demo: https://cloudwise-gamma.vercel.app
- Health: https://cloudwise-gamma.vercel.app/health
- Repository: https://github.com/Tam-ato/Cloudwise
- Demo video: ADD LINK

## 8. Declaration
This is my own individual work. I used Claude (AI) for code, debugging and documentation.

