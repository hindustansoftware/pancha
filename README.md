# Sales Funnel CRM – Frontend Architecture & UI/UX Blueprint

Premium SaaS CRM design inspired by **Google Workspace + Gmail + Google Analytics + Notion + Linear + HubSpot**.

## 1) Product UX Vision

- Ultra-clean, whitespace-first, low cognitive load
- Fast, keyboard-friendly workflows for call center and sales teams
- Consistent information hierarchy (search-first, list-detail, contextual actions)
- Material Design rhythm with enterprise precision
- Responsive by default: desktop command center + mobile execution

## 2) Visual Design System

### Brand Tokens

- **Primary**: `#1A73E8`
- **Background**: `#FFFFFF`
- **Border**: `#E5EAF0`
- **Text Primary**: `#1F2937`
- **Text Secondary**: `#6B7280`
- **Success**: `#16A34A`
- **Warning**: `#F59E0B`
- **Danger**: `#DC2626`

### Typography

- Font stack: `"Google Sans", "Inter", system-ui, sans-serif`
- Scale:
  - Display: 32/40
  - H1: 24/32
  - H2: 20/28
  - Body: 14/22
  - Caption: 12/18

### Spacing & Radius

- Spacing scale: 4, 8, 12, 16, 24, 32, 48
- Radius: 8 (inputs), 12 (cards), 16 (modals)
- Shadows:
  - Card: `0 1px 2px rgba(16,24,40,.04), 0 1px 3px rgba(16,24,40,.08)`
  - Hover: `0 4px 10px rgba(16,24,40,.10)`

## 3) Application Information Architecture

### Primary Navigation

1. Dashboard
2. Leads
3. Pipeline
4. Calls
5. Tasks
6. Customers
7. Reports
8. WhatsApp
9. Team Management
10. Settings
11. Notifications
12. Profile

### Global UX Shell

- **Sticky header** with Google-style global search + quick actions + notifications
- **Minimal left sidebar** (icon + label + collapse)
- **Content canvas** with page-level filters/actions
- **Floating Action Button** for `+ Lead`, `+ Task`, `+ Call Note`
- **Floating Dialer** docked bottom-right for call center agents

## 4) Role-Based Experience

- **Super Admin**: full access, tenant/configuration control
- **Manager**: reporting, team assignment, funnel oversight
- **Team Leader**: team queue management, coaching analytics
- **Sales Executive**: lead lifecycle, calls, follow-ups, tasks
- **Support Agent**: tickets/WhatsApp/call callbacks/customer records
- **Customer Panel**: own profile, invoices, communication history

## 5) Page-by-Page UX Layouts

## Dashboard
- KPI cards: total leads, won revenue, open follow-ups, active calls
- Conversion funnel graph (stage-by-stage)
- Team performance table (today/week/month)
- Follow-up reminders timeline
- Recent activity stream
- Live lead status ticker

## Leads
- Search + saved filters + tag filters
- Data grid with columns: score, owner, stage, source, last touch
- Right-side detail drawer (notes, files, timeline)
- Bulk actions bar (assign/tag/export)

## Pipeline
- Drag-and-drop Kanban columns:
  New Lead → Contacted → Interested → Follow-up → Qualified → Proposal Sent → Negotiation → Payment Pending → Won → Lost
- Card quick actions (call, WhatsApp, note, move)
- Real-time updates via WebSocket

## Calls
- Live queue + call status panel
- Click-to-call from any lead/customer context
- Call logs table + recordings + sentiment tags
- Incoming call popup with contact context and scripts

## Tasks
- Board/List/Calendar toggle
- Priority and due-date chips
- Team assignment and progress

## Customers
- Profile header with lifecycle status
- Documents vault, invoices, payment timeline
- 360° communication timeline (calls + WhatsApp + notes + email)

## Reports
- Revenue trend charts
- Funnel conversion by source/campaign/owner
- Agent productivity and call quality analytics
- Export: PDF/Excel/CSV

## WhatsApp
- Shared inbox with assignment states
- Template and bulk messaging
- Automation sequences for nurturing

## Settings
- Permissions matrix
- Funnel stage customization
- Integrations: telephony, WhatsApp API, SMTP, webhooks, payment gateways
- Branding + company profile + automation defaults

## 6) Dashboard Wireframe (Text)

```txt
┌──────────────────────────────────────────────────────────────────────────────┐
│ [☰] Logo   [ Global Search leads, customers, calls... ]   🔔  ⌘K  Avatar   │
├──────────────┬───────────────────────────────────────────────────────────────┤
│ Sidebar      │ KPI Cards (4)                                                │
│ Dashboard    │ [Total Leads] [Revenue] [Conversion] [Open Follow-ups]       │
│ Leads        │                                                               │
│ Pipeline     │ Conversion Funnel Chart            Team Performance Table      │
│ Calls        │                                                               │
│ Tasks        │ Follow-up Timeline                 Recent Activity Feed        │
│ Customers    │                                                               │
│ Reports      │ Live Lead Status + Call Summary                               │
└──────────────┴───────────────────────────────────────────────────────────────┘
                          [ + ] FAB                    [ Floating Dialer ]
```

## 7) Component Hierarchy (React/Next.js)

- `AppShell`
  - `TopHeader`
    - `GlobalSearch`
    - `QuickCreateMenu`
    - `NotificationBell`
    - `ProfileMenu`
  - `SidebarNav`
  - `MainContent`
    - Page components
  - `FloatingActionButton`
  - `FloatingDialer`

### Reusable Domain Components

- `KpiCard`, `MetricTrendChip`, `AnalyticsChart`
- `DataTable`, `FilterBar`, `BulkActionBar`
- `LeadCard`, `PipelineColumn`, `StageBadge`
- `CallPopup`, `CallLogRow`, `RecordingPlayer`
- `TaskCard`, `PriorityBadge`
- `CustomerHeader`, `TimelineEvent`
- `AiSuggestionPanel`, `SmartSearchBar`

## 8) Frontend Architecture (Next.js)

```txt
src/
  app/
    (auth)/login
    (auth)/forgot-password
    (auth)/otp-verification
    (platform)/dashboard
    (platform)/leads
    (platform)/pipeline
    (platform)/calls
    (platform)/tasks
    (platform)/customers
    (platform)/reports
    (platform)/whatsapp
    (platform)/team
    (platform)/settings
    (platform)/notifications
    (platform)/profile
  components/
    layout/
    charts/
    leads/
    calls/
    tasks/
    customers/
    whatsapp/
    ai/
    common/
  lib/
    api-client.ts
    auth.ts
    rbac.ts
    websocket.ts
    constants.ts
  hooks/
    useAuth.ts
    useLeads.ts
    usePipeline.ts
    useCalls.ts
  store/
    useAppStore.ts
  styles/
    globals.css
```

## 9) Suggested Data Model (Core Tables)

- `users` (id, name, email, phone, role, status, last_login)
- `roles` (id, name, permissions_json)
- `leads` (id, name, source, score, stage, owner_id, value, status, created_at)
- `lead_activities` (id, lead_id, type, actor_id, note, metadata_json, created_at)
- `lead_tags` (lead_id, tag_id)
- `tasks` (id, title, description, priority, due_at, assignee_id, related_lead_id)
- `calls` (id, lead_id, agent_id, direction, status, started_at, ended_at, recording_url)
- `follow_ups` (id, lead_id, scheduled_at, repeat_rule, channel, status)
- `customers` (id, lead_id, company, billing_profile_json, health_score)
- `invoices` (id, customer_id, amount, due_date, paid_at, status)
- `whatsapp_threads` (id, lead_id, owner_id, status, last_message_at)
- `whatsapp_messages` (id, thread_id, direction, message_type, body, sent_at)
- `notifications` (id, user_id, channel, title, body, read_at)
- `ai_insights` (id, entity_type, entity_id, insight_type, payload_json, created_at)

## 10) API Architecture (REST + Realtime)

- Auth: `/api/v1/auth/*`
- Users/Roles: `/api/v1/users`, `/api/v1/roles`
- Leads: `/api/v1/leads`, `/api/v1/leads/:id/activities`
- Pipeline: `/api/v1/pipeline/stages`, `/api/v1/pipeline/move`
- Calls: `/api/v1/calls`, `/api/v1/calls/:id/recording`
- Tasks: `/api/v1/tasks`
- Customers: `/api/v1/customers`, `/api/v1/invoices`
- WhatsApp: `/api/v1/whatsapp/threads`, `/api/v1/whatsapp/messages`
- Reports: `/api/v1/reports/*`
- Notifications: `/api/v1/notifications`
- AI: `/api/v1/ai/score`, `/api/v1/ai/suggestions`, `/api/v1/ai/search`
- Realtime channel events:
  - `lead.updated`
  - `pipeline.moved`
  - `call.incoming`
  - `task.due`
  - `notification.created`

## 11) Security & Performance

- RBAC middleware at route + API level
- JWT/Session with refresh flow
- Audit logging for every critical mutation
- Optimistic UI for drag-and-drop and status updates
- Route-level code splitting
- Virtualized tables for large lead/call datasets
- Caching with SWR/React Query

## 12) Keyboard Shortcuts

- `⌘/Ctrl + K`: global search
- `G then D`: Dashboard
- `G then L`: Leads
- `N then L`: new lead
- `N then T`: new task
- `C`: open dialer

## 13) Theme Support

- Light mode default
- Dark mode optional (`prefers-color-scheme` + manual toggle)
- Contrast-safe semantic tokens

## 14) Production-Ready Frontend Starter (Core)

See `src/` folder for a runnable architecture starter with:
- Next.js app router layout
- MUI + Tailwind setup conventions
- App shell, dashboard, leads, pipeline examples
- Componentized cards, tables, and Kanban columns

