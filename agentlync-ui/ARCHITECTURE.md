# AgentLync — System Architecture & Blueprint

## 1. System Architecture Diagram (Textual)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         AGENTLYNC PLATFORM                              │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │                     FRONTEND (React + Mantine)                   │    │
│  │                                                                  │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │    │
│  │  │  Login/  │ │Dashboard │ │Marketplace│ │ Workflow │           │    │
│  │  │   SSO    │ │  Page    │ │  + Detail │ │  Builder │           │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐                        │    │
│  │  │  Token   │ │  Admin   │ │ My Agents│                        │    │
│  │  │  Usage   │ │  Panel   │ │   Page   │                        │    │
│  │  └──────────┘ └──────────┘ └──────────┘                        │    │
│  │                                                                  │    │
│  │  State: TanStack Query │ Router: React Router │ UI: Mantine 7   │    │
│  └──────────────────────────┬──────────────────────────────────────┘    │
│                              │ HTTPS / WebSocket                         │
│  ┌──────────────────────────┴──────────────────────────────────────┐    │
│  │                   API GATEWAY (Node.js / Express)                │    │
│  │                                                                  │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐          │    │
│  │  │  Auth    │ │  Agent   │ │ Workflow │ │  Token   │          │    │
│  │  │  Service │ │  Service │ │  Service │ │  Service │          │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘          │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐                       │    │
│  │  │  Org     │ │  Admin   │ │  LLM     │                       │    │
│  │  │  Service │ │  Service │ │  Service │                       │    │
│  │  └──────────┘ └──────────┘ └──────────┘                       │    │
│  └──────────────────────────┬──────────────────────────────────────┘    │
│                              │                                           │
│  ┌──────────────────────────┴──────────────────────────────────────┐    │
│  │                  AGENT EXECUTION LAYER                           │    │
│  │                                                                  │    │
│  │  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐       │    │
│  │  │  Execution    │  │  Scheduler    │  │  Event Bus    │       │    │
│  │  │  Engine       │  │  (Cron/Event) │  │  (Redis/NATS) │       │    │
│  │  └───────┬───────┘  └───────────────┘  └───────────────┘       │    │
│  │          │                                                       │    │
│  │  ┌───────┴────────────────────────────────────┐                 │    │
│  │  │          LLM ABSTRACTION LAYER             │                 │    │
│  │  │                                             │                 │    │
│  │  │  ┌─────────┐ ┌──────────┐ ┌─────────┐     │                 │    │
│  │  │  │ OpenAI  │ │  Azure   │ │  Local  │     │                 │    │
│  │  │  │ Adapter │ │  OpenAI  │ │ (Ollama)│     │                 │    │
│  │  │  └─────────┘ └──────────┘ └─────────┘     │                 │    │
│  │  │  ┌──────────┐                              │                 │    │
│  │  │  │Anthropic │                              │                 │    │
│  │  │  │ Adapter  │                              │                 │    │
│  │  │  └──────────┘                              │                 │    │
│  │  └────────────────────────────────────────────┘                 │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │                   INTEGRATION LAYER                              │    │
│  │                                                                  │    │
│  │  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐       │    │
│  │  │  Flowise      │  │  External     │  │  Embedded     │       │    │
│  │  │  Connector    │  │  API Gateway  │  │  App Runner   │       │    │
│  │  └───────────────┘  └───────────────┘  └───────────────┘       │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │                   DATA & STORAGE                                 │    │
│  │                                                                  │    │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐   │    │
│  │  │PostgreSQL │  │  Redis    │  │  S3/Minio │  │ Audit Log │   │    │
│  │  │(Primary)  │  │ (Cache)   │  │ (Files)   │  │(Append-only)│  │    │
│  │  └───────────┘  └───────────┘  └───────────┘  └───────────┘   │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │                   INFRASTRUCTURE                                 │    │
│  │                                                                  │    │
│  │  Kubernetes │ Docker │ Helm Charts │ Terraform                   │    │
│  │  Prometheus + Grafana │ ELK Stack │ Jaeger Tracing              │    │
│  └─────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Component Breakdown

### Frontend Components

```
src/
├── components/
│   ├── layout/
│   │   └── AppShell.tsx          # Main app shell (header, sidebar, navigation)
│   ├── common/
│   │   ├── StatCard.tsx          # Reusable stat display card
│   │   ├── AgentCard.tsx         # Agent marketplace card (avatar, rating, hire CTA)
│   │   └── ExecutionStatusBadge  # Status indicator for agent runs
│   ├── agents/                   # [Future] Agent-specific components
│   ├── marketplace/              # [Future] Marketplace filters, search
│   ├── dashboard/                # [Future] Dashboard widgets
│   ├── workflow/                 # [Future] Custom ReactFlow nodes
│   ├── tokens/                   # [Future] Billing components
│   ├── admin/                    # [Future] Admin-specific components
│   └── auth/                     # [Future] Auth forms, SSO buttons
├── pages/
│   ├── DashboardPage.tsx         # Main dashboard with stats, charts, executions
│   ├── MarketplacePage.tsx       # Agent discovery with filters and search
│   ├── AgentDetailPage.tsx       # Full agent detail (overview, I/O, executions, config)
│   ├── MyAgentsPage.tsx          # Hired agents + execution history
│   ├── WorkflowPage.tsx          # Visual workflow builder (ReactFlow)
│   ├── TokenUsagePage.tsx        # Usage analytics + token purchase
│   ├── AdminPage.tsx             # Agent mgmt, org settings, LLM config, import
│   └── LoginPage.tsx             # SSO + email login
├── types/
│   └── index.ts                  # All TypeScript domain types (50+ types)
├── data/
│   └── mock.ts                   # Complete mock data (agents, org, executions, etc.)
├── theme/
│   └── index.ts                  # Mantine theme (brand colors, typography, shadows)
├── hooks/                        # [Future] Custom React hooks
└── api/                          # [Future] API client layer
```

### Backend Services (Proposed)

```
backend/
├── services/
│   ├── auth-service/             # JWT + SSO (Microsoft/Google OIDC)
│   │   ├── strategies/           # Passport strategies
│   │   ├── middleware/           # Auth middleware
│   │   └── routes/              # /auth/login, /auth/sso, /auth/refresh
│   │
│   ├── agent-service/            # CRUD for agents + marketplace
│   │   ├── controllers/         # Agent CRUD, search, categories
│   │   ├── models/              # Agent, AgentVersion, AgentReview
│   │   └── routes/              # /agents, /agents/:id, /agents/search
│   │
│   ├── execution-service/        # Agent run management
│   │   ├── engine/              # Execution orchestrator
│   │   ├── scheduler/           # Cron-based scheduling
│   │   ├── event-handler/       # Event-driven triggers
│   │   └── routes/              # /executions, /executions/:id/logs
│   │
│   ├── workflow-service/         # Workflow (Lync) management
│   │   ├── engine/              # DAG executor
│   │   ├── validators/          # Flow validation
│   │   └── routes/              # /workflows, /workflows/:id/run
│   │
│   ├── token-service/            # Billing and token management
│   │   ├── billing/             # Stripe integration
│   │   ├── metering/            # Usage tracking
│   │   └── routes/              # /tokens/balance, /tokens/purchase
│   │
│   ├── org-service/              # Multi-tenant org management
│   │   ├── controllers/         # Org CRUD, member management
│   │   └── routes/              # /orgs, /orgs/:id/members
│   │
│   ├── llm-service/              # LLM abstraction layer
│   │   ├── adapters/            # OpenAI, Azure, Anthropic, Ollama
│   │   ├── router/              # Model routing logic
│   │   └── routes/              # /llm/providers, /llm/models
│   │
│   └── admin-service/            # Platform admin operations
│       ├── import/              # Flowise, API, embedded importers
│       └── routes/              # /admin/agents/approve, /admin/publish
│
├── shared/
│   ├── database/                # Prisma / TypeORM setup
│   ├── middleware/              # Tenant isolation, rate limiting, audit
│   ├── events/                  # Event bus (Redis Streams / NATS)
│   └── utils/                   # Common utilities
│
└── infra/
    ├── docker/                  # Dockerfiles for each service
    ├── k8s/                     # Kubernetes manifests
    ├── helm/                    # Helm charts
    └── terraform/               # Cloud provisioning
```

---

## 3. Key User Flows

### Flow 1: Agent Discovery → Hire → Run
```
Login (SSO/Email)
  → Dashboard (overview)
  → Marketplace (browse/search)
  → Agent Detail (review capabilities, I/O, pricing)
  → "Hire Agent" (adds to org)
  → My Agents (view hired agents)
  → "Run" → Input form → Execution → Results
```

### Flow 2: Workflow Creation
```
Workflows Page
  → "New Workflow"
  → Visual Canvas (ReactFlow)
  → Drag agents from sidebar
  → Connect nodes (define data flow)
  → Set triggers (manual/scheduled/event)
  → Configure conditions & branching
  → Save → Activate
  → Monitor executions
```

### Flow 3: Admin Agent Publishing
```
Admin Panel → Agent Management
  → "Publish Agent" OR "Import from Flowise"
  → Fill metadata (name, description, I/O, pricing)
  → Set visibility (public/private/org)
  → Submit for approval
  → Approve/Reject
  → Published to marketplace
```

### Flow 4: Token Management
```
Token Usage Page
  → View balance & usage trends
  → Breakdown by agent
  → Set alerts (threshold warnings)
  → "Purchase Tokens"
  → Select package (Starter/Growth/Scale/Enterprise)
  → Payment → Balance updated
```

### Flow 5: LLM Configuration
```
Admin → LLM Configuration
  → View providers (OpenAI, Azure, Anthropic, Local)
  → Configure API keys
  → Set org default
  → Per-agent override (in agent config)
```

---

## 4. Database Schema (Key Tables)

```sql
-- Multi-tenant organizations
organizations (id, name, slug, plan, token_balance, settings_json, created_at)
org_members (id, org_id, user_id, role, joined_at)
users (id, name, email, avatar, sso_provider, sso_id, created_at)

-- Agent registry
agents (id, name, slug, description, long_description, category, source,
        visibility, approval_status, version, avatar, cover_color,
        problem_solved, input_format, output_format, token_estimate_json,
        author_org_id, pricing_json, capabilities_json, llm_requirements_json,
        created_at, updated_at)
agent_versions (id, agent_id, version, changelog, created_at)
agent_reviews (id, agent_id, user_id, rating, comment, created_at)
agent_tags (agent_id, tag)

-- Hiring and execution
hired_agents (id, agent_id, org_id, hired_by, config_json, hired_at)
executions (id, agent_id, org_id, triggered_by, mode, status,
            input_json, output_json, tokens_used, cost,
            started_at, completed_at, duration_ms)
execution_logs (id, execution_id, timestamp, level, message)

-- Workflows
workflows (id, name, description, org_id, created_by, status, created_at, updated_at)
workflow_nodes (id, workflow_id, type, position_json, data_json)
workflow_edges (id, workflow_id, source_id, target_id, label, condition)
workflow_runs (id, workflow_id, status, started_at, completed_at)

-- Tokens & billing
token_transactions (id, org_id, type, amount, package_id, stripe_id, created_at)
token_usage (id, org_id, agent_id, execution_id, tokens, cost, date)
token_alerts (id, org_id, threshold, enabled)

-- LLM configuration
llm_providers (id, org_id, provider, name, api_key_encrypted, is_default)
llm_models (id, provider_id, model_id, name, context_window, cost_per_1k)
```

---

## 5. API Endpoints (Key Routes)

```
# Auth
POST   /api/auth/login              # Email/password login
POST   /api/auth/sso/:provider      # SSO callback (microsoft/google)
POST   /api/auth/refresh             # Refresh JWT
POST   /api/auth/logout              # Logout

# Organizations
GET    /api/orgs/:id                 # Get org details
PUT    /api/orgs/:id                 # Update org
GET    /api/orgs/:id/members         # List members
POST   /api/orgs/:id/members/invite  # Invite member
DELETE /api/orgs/:id/members/:uid    # Remove member

# Marketplace
GET    /api/agents                   # List agents (with filters, pagination)
GET    /api/agents/:id               # Agent detail
GET    /api/agents/search            # Full-text search
GET    /api/agents/categories        # Category listing

# Agent Operations
POST   /api/orgs/:oid/agents/hire    # Hire agent
GET    /api/orgs/:oid/agents         # List hired agents
POST   /api/agents/:id/run           # Run agent (manual)
GET    /api/executions/:id           # Execution status
GET    /api/executions/:id/logs      # Execution logs
POST   /api/agents/:id/schedule      # Schedule agent run

# Workflows
GET    /api/orgs/:oid/workflows      # List workflows
POST   /api/orgs/:oid/workflows      # Create workflow
PUT    /api/workflows/:id            # Update workflow
POST   /api/workflows/:id/run        # Run workflow
GET    /api/workflows/:id/runs       # Workflow run history

# Tokens
GET    /api/orgs/:oid/tokens/balance # Token balance
GET    /api/orgs/:oid/tokens/usage   # Usage history
POST   /api/orgs/:oid/tokens/purchase# Purchase tokens
GET    /api/orgs/:oid/tokens/breakdown # Cost breakdown

# Admin
GET    /api/admin/agents/pending     # Pending approvals
POST   /api/admin/agents/:id/approve # Approve agent
POST   /api/admin/agents/:id/reject  # Reject agent
POST   /api/admin/agents/import      # Import from Flowise/API
GET    /api/admin/llm/providers      # List LLM providers
PUT    /api/admin/llm/providers/:id  # Configure provider

# Dashboard
GET    /api/orgs/:oid/dashboard      # Aggregated dashboard stats
```

---

## 6. Design Decisions & Scalability

### Multi-Tenancy
- **Row-level isolation** via `org_id` on all tenant-scoped tables
- Middleware extracts tenant from JWT → injects into query context
- Future: schema-per-tenant for enterprise compliance

### Agent Execution
- **Execution Engine** runs agents in isolated containers (Docker-in-Docker or K8s Jobs)
- **Queue-based** processing (Redis/BullMQ) for async execution
- **Timeout** and **resource limits** per agent
- **Retry** with exponential backoff for transient failures

### LLM Abstraction
- **Adapter pattern**: each LLM provider implements `ILlmAdapter` interface
- **Router** selects adapter based on: agent config > org default > platform default
- **Fallback chain**: if primary fails, try secondary provider
- **Token metering** at adapter level (pre/post count)

### Workflow Engine
- **DAG-based** execution (topological sort for ordering)
- **Parallel branches** execute concurrently
- **Condition nodes** evaluate expressions against previous output
- **Data transformation** between nodes (JSONata/JMESPath)

### Token Economy
- **Pre-deduction** model: estimate tokens, deduct, refund difference
- **Rate limiting** per org/user based on plan
- **Usage alerts** at configurable thresholds (50%, 80%, 95%)
- **Audit trail** for all token transactions

### Future: Agent Builder
- Architecture includes **Flowise Connector** in integration layer
- Agents have `source` field supporting `flowise` type
- Import pipeline translates Flowise flows to AgentLync agent format
- Future embedded builder will use same agent schema

### Deployment
- **Cloud**: Multi-tenant SaaS on Kubernetes (EKS/GKE)
- **On-prem**: Helm chart with all services + dependencies
- **Hybrid**: Agent execution on-prem, management plane in cloud
- **Config**: Environment-based (12-factor app)

---

## 7. Tech Stack Summary

| Layer        | Technology                                   |
|-------------|----------------------------------------------|
| Frontend    | React 18, Mantine 7, TanStack Query, ReactFlow, Recharts |
| API         | Node.js, Express/Fastify, Zod validation     |
| Database    | PostgreSQL (primary), Redis (cache/queue)     |
| Auth        | JWT + OIDC (Microsoft/Google SSO)            |
| Storage     | S3/MinIO (file uploads)                       |
| Queue       | BullMQ (Redis-backed)                         |
| Events      | Redis Streams or NATS                         |
| LLMs        | OpenAI, Azure OpenAI, Anthropic, Ollama       |
| Monitoring  | Prometheus, Grafana, ELK, Jaeger              |
| Infra       | Docker, Kubernetes, Helm, Terraform           |
| CI/CD       | GitHub Actions                                |
