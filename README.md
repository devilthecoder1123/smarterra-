# SmartTerra — Water Network Editor

A single-page React application for reviewing and editing a water distribution
network on a map, with **role-based access control** and a full
**edit → review → approve → publish** governance workflow. No backend — all
state lives in the browser and survives a refresh.

Built for the SmartTerra Full-Stack interview assignment, with an emphasis on
clean domain modelling, correct RBAC, and well-separated state — the areas the
brief weights most heavily.

**Stack:** React 19 · Vite · JavaScript · Zustand (split stores + persist) ·
React Router · React Hook Form + Zod · React Leaflet · Immer · Tailwind CSS.

**Layout:** top toolbar → left navigation → centre interactive map → right
inspector panel → bottom activity dock.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build        # production build (also the CI type/graph check)
npm run preview      # serve the production build
npm run lint         # ESLint (flat config)
npm run format       # Prettier write
```

> The map uses public OpenStreetMap tiles, so an internet connection is needed
> for the basemap during the demo. The network geometry itself is local.

---

## Seeded users

No passwords — pick a user on the login screen to assume their role. Each role
sees and can do **exactly** what its permissions allow.

| User | Role | Can do |
| --- | --- | --- |
| Ava Sterling | **Admin** | Review pending edits, approve/reject, publish the approved edit as the default network. Comment. |
| Ravi Menon | **Editor** | Create/modify/add/remove network elements, split pipes, assign field tasks, submit edits for approval. Comment. |
| Lena Fischer | **Editor** | (second editor) |
| Diego Alvarez | **Operator** | Receive assigned field tasks and submit the field form. Comment. Cannot edit the network. |
| Mei Lin | **Operator** | (second operator) |

---

## Walk through the whole flow (≈ 3 minutes)

1. **Editor (Ravi):** On *Map & Editor*, click **+ New** to create a draft edit,
   then use the **Tools** to change the network — select an element and edit its
   properties, drop a Junction/Valve, **Connect** two nodes into a pipe, or drop
   a **Junction onto a pipe to split it**. Toggle the **Proposed** layer to see
   your changes highlighted (green = added, amber = modified).
2. **Editor:** Open the edit's detail page → **Assign field task to operator**
   with an instruction (e.g. "verify P2's diameter on site").
3. **Operator (Diego):** *My Tasks* shows the assignment. Open it and **submit
   the field form** (observed value, condition, notes, mock photo).
4. **Editor:** Back on the edit, **Submit for approval**.
5. **Admin (Ava):** *Approvals* → open the edit. Review the **diff**, the
   **field submission**, and the **conversation**, then **Approve**, then
   **Publish**. (Or **Reject** with a reason — it returns to the editor.)
6. On publish, the change merges into the **published network** everyone sees.
   The complete **audit trail** records who did what and when throughout.

Refresh at any point — users, edits, field input and history all persist.

---

## Architecture

Clean-architecture layers, organised **feature-first**. The dependency rule
points inward: `components → hooks → services → { domain, store }`. The domain
depends on nothing.

```
src/
  app/            # composition root: router, guards, layout shell, global styles
  domain/         # PURE business logic (no React, no store) — the shared kernel
    network/      #   element models, normalised network ops, GeoJSON adapter, property schemas
    geometry/     #   haversine length, point→segment projection, pipe split maths
    edit/         #   Edit model, finite state machine, patch ops, diff
    permissions/  #   RBAC matrix + can()
    audit/  field-task/  conversation/  shared/
  store/          # Zustand: 5 focused stores (auth/network/edit/task/ui) + derive helpers
  services/       # application layer: permission-check → domain compute → commit → audit
  features/       # UI, one isolated folder per feature (never import each other)
    authentication/  network-map/  editor/  operator/
    approval/        conversation/  audit/   edit-inspector/
  shared/         # design-system primitives, cross-cutting hooks, utils, constants, seed data
```

**Why the domain sits outside `features/`:** the network and edit models are a
shared kernel used by the editor, approval and operator features alike. Keeping
them in `domain/` lets features stay isolated and communicate only through the
store and services — no feature imports another. Pages (e.g. the edit detail
page) are the composition roots that wire several features together.

### Data flow for a mutation

```
Component → feature hook → service.method()
                              ├─ permissionService.assertCan(action, { edit, task })  ← RBAC enforced here
                              ├─ pure domain compute (patch / geometry / transition)
                              └─ editStore.updateEdit(id, draft => { mutate; auditService.recordAudit(draft) })
                                   (Immer transaction: change + audit committed atomically;
                                    fieldTask.service additionally writes taskStore in the same call)
```

Business logic lives in `services/` and `domain/`; components only render.

---

## State model — split Zustand stores

State is split into focused stores (each in `src/store/`) rather than one giant
store, so each concern owns its own data, persistence, and lifecycle:

| Store | Owns | Persisted |
| --- | --- | --- |
| `authStore` | `currentUserId` (session) | ✓ |
| `networkStore` | the single published network `{ byId, allIds }` + `version` | ✓ |
| `editStore` | Edit aggregates `{ byId, allIds }` — each embeds its change patch, thread, audit, status | ✓ |
| `taskStore` | field tasks keyed by edit id (`byEditId`) | ✓ |
| `uiStore` | ephemeral view state: active edit, selection, tool mode, layer, toasts | ✗ (by design) |

The published network is kept **separate** from proposals and history — the
separation the rubric rewards. Ephemeral map interaction lives in `uiStore` and
is intentionally **not** persisted, so a refresh returns to a clean state while
the domain stores remain a pure record.

**Why a separate `taskStore`?** A field task has its own lifecycle and is the
operator's primary object, so it's modelled as its own entity (referencing its
edit by id) rather than inlined on the edit. `fieldTask.service` is the one place
that writes both stores together (the task record + the edit's status/audit) in a
single logical action, so the workflow can never land half-applied.

**Edits are patches, not snapshots.** An edit stores
`changes = { upserts, deletes }` relative to the published network. Three payoffs:

- **Diff for free** — the diff view and the proposed-map overlay both read
  straight from the patch.
- **Composability** — publishing merges the patch onto the *current* published
  network, so two independently-approved edits compose instead of the second
  clobbering the first (the bug the naive "store a full copy" model has).
- **Small & auditable** — only what changed is persisted.

Editing works against the **projection** (`applyPatch(published, edit.changes)`),
so changes compose within a single draft (you can edit an element you just added).

**Persistence:** each domain store uses `zustand/persist` (localStorage) under
its own key, with a schema `version` + `migrate` so a future shape change won't
corrupt a returning user's data.

---

## Role-based access control

RBAC is centralised in `domain/permissions/rbac.js` and exposed through
`permission.service` (enforcement) and the `usePermissions` hook (UI). Both use
the **same** `can(user, action, { edit, task })` predicate, so the UI and the
enforcement layer can never disagree.

Access has two layers:

1. **Capability** — does this role ever get this action? (the matrix)
2. **Contextual guard** — for edit-scoped actions, is it legal *right now* given
   ownership/assignment and the edit's current state? The state part delegates
   to the state machine, so "may I?" and "is the transition legal?" stay in sync.

Enforcement is in logic, not just markup: every mutating service calls
`assertCan` and throws a `PermissionError` if denied — disabled buttons are only
a convenience on top. Role-only areas (Approvals, Tasks) are additionally guarded
at the **route** level.

---

## Edit lifecycle (finite state machine)

```
        submit
 DRAFT ─────────────► PENDING_APPROVAL ──approve──► APPROVED ──publish──► PUBLISHED
   │ ▲                     │
assign│ recall             └──reject──► REJECTED ──(resume)──► DRAFT
   ▼ │                                    (reason recorded)
 ASSIGNED ──field form──► FIELD_SUBMITTED ──submit──► PENDING_APPROVAL
```

Legal transitions are a single table in `domain/edit/stateMachine.js`. Illegal
transitions are structurally impossible — `assertTransition` throws, and services
never hand-set a status.

---

## Key decisions, assumptions & trade-offs

- **JavaScript, not TypeScript** (per the chosen stack). Type-safety concerns are
  addressed pragmatically: discriminated-union *shapes* via `type`-tagged
  factories, and **Zod** for runtime validation at the one place untyped data
  enters — the forms (and a persistence migration guard).
- **Two-step approve → publish.** The capability table lists "approve/reject" and
  "publish" as distinct powers, so `APPROVED` and `PUBLISHED` are distinct states.
  Approving signs off; publishing merges into the default network. This gives a
  review-then-commit gate.
- **Valves are point nodes**, following the sample GeoJSON (not EPANET-style link
  valves). No hydraulic simulation, as specified.
- **Pipe split:** dropping a Junction onto a pipe (Junction tool) or using the
  Split tool inserts a junction at the projected point and replaces the pipe with
  two segments that inherit its properties, with lengths apportioned by the split
  position (haversine geometry).
- **Delete cascades:** deleting a node removes its incident pipes in the same
  edit, so connectivity is never left dangling.
- **Concurrency:** the patch model composes on publish; the edit summary also
  surfaces a *staleness* note when the published network advanced past the edit's
  base version.
- **Styling** is Tailwind CSS with a small customised theme (muted slate palette,
  one indigo accent, tight type scale) in `tailwind.config.js`. Repeated variants
  (Button, Badge) are data-driven class maps rather than copy-pasted utility
  strings, so styling stays DRY.
- **Split stores over one giant store** (per the brief), with the one genuinely
  atomic cross-store action — assign/submit a field task — coordinated inside
  `fieldTask.service`.

### Stretch goals

- ✅ **Diff view** of a pending edit (proposed vs current, per-field).
- ✅ **Proposed-layer map overlay** with a Published/Proposed toggle and distinct
  styling for added/modified elements.

---

## What I'd add next

Given more time: unit tests for the pure domain (state machine, patch, diff,
geometry — all framework-free and trivially testable), undo/redo on the draft
edit (the patch model makes this natural), element search/filter, and JSON
import/export (the GeoJSON adapter is already in place).
