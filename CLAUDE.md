# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**SAP Orchestration Studio** — an MVP web application to be used alongside SAP Engagement Cloud (formerly SAP Emarsys). It provides a control center for managing email campaigns (Messages) and Engagement Flows across SAP Lines of Business (Sales Cloud, Services Cloud for now).

This is an **interactive prototype** built for stakeholder presentation and Figma design handover. Code is production-quality TypeScript for eventual developer handover.

## Tech Stack

- **Framework:** SAPUI5 1.145.0 (not OpenUI5)
- **Language:** TypeScript
- **Design system:** SAP Fiori with Horizon theme
- **Namespace:** `com.sap.orchestrationstudio`
- **Build/dev tooling:** UI5 CLI (`@ui5/cli`), `ui5-tooling-transpile` for TS
- **No backend** — all data is client-side JSON

## Commands

- `npm start` — starts dev server on port 8080, opens `index.html`
- `npm run build` — production build to `dist/`
- `npm run lint` — ESLint
- `npm run ui5lint` — UI5 linter (checks for deprecated APIs, accessibility)
- `npm run ts-typecheck` — TypeScript type checking

**Important:** Always open `http://localhost:8080/index.html` (not just `/`). The UI5 dev server does not serve a default index.

## Repository Structure

```
studio-mvp/
  docs/
    product_definition.md          # comprehensive product definition
    mvp_specs.md                   # MVP scope and UI specifications
  branding/sap_logo.svg            # SAP logo source
  package.json                     # npm project config
  tsconfig.json                    # TypeScript config
  ui5.yaml                         # UI5 tooling config
  webapp/
    Component.ts                   # app component — model init + router
    index.html                     # bootstrap via ComponentSupport
    manifest.json                  # routes, targets, models, lib deps
    branding/sap_logo.svg          # copy for UI5 dev server
    controller/
      App.controller.ts            # shell bar + side nav + route sync
      BaseController.ts            # shared controller utilities
      Dashboard.controller.ts      # summary tiles, recent activity, active flows table
      EngagementFlows.controller.ts    # list with CRUD actions
      EngagementFlowObject.controller.ts  # create/edit object page
      Messages.controller.ts       # messages table + actions
      Signals.controller.ts        # signals table + actions
    css/
      style.css                    # token styling, custom overrides
    fragment/
      EmailPreviewDialog.fragment.xml  # email HTML preview dialog
    i18n/
      i18n.properties              # all UI strings
      i18n_en.properties           # English locale
    model/
      data/
        messages.json              # 12 message records
        engagementFlows.json       # 10 engagement flow records
        signals.json               # 10 signal records
        emailTemplates.json        # HTML email templates keyed by messageId
      formatter.ts                 # status computation, date formatting, token processing
      models.ts                    # device model factory
    view/
      App.view.xml                 # root: ToolPage + ShellBar + SideNavigation
      Dashboard.view.xml           # ScrollContainer + summary tiles + recent activity + active flows table
      EngagementFlows.view.xml     # DynamicPage + filter header + table
      EngagementFlowObject.view.xml  # ObjectPageLayout with form
      Messages.view.xml            # DynamicPage + filter header + table
      Signals.view.xml             # DynamicPage + filter header + table
```

## Domain Model

**Messages** — email campaigns from SAP Engagement Cloud. Have metadata (language, subject, from name/email, preheader, creator, date), may contain personalization tokens, can be rendered as HTML preview, and can be marked as flow-eligible.

**EngagementFlow** — orchestrations that associate a Message and a Signal with a Line of Business (Sales Cloud or Services Cloud). Signal is required. Support CRUD operations and activation/deactivation.

**Signals** — behavioral triggers/events captured from SAP systems (e.g., quote accepted, case opened) scoped to a Line of Business. Can be marked as flow-eligible and attached to Engagement Flows.

### Data Shapes

```typescript
interface Message {
  messageId: string;
  messageName: string;
  language: string;         // EN, DE, FR, ES
  subjectLine: string;
  fromName: string;
  fromEmail: string;
  preheader: string;
  createdBy: string;
  createdOn: string;        // YYYY-MM-DD
  flowEligibility: "Eligible" | "Not Eligible";
  personalizationTokens: string[];
}

interface EngagementFlow {
  flowId: string;
  flowName: string;
  messageId: string;
  messageName: string;      // denormalized from Message
  signalId: string;
  signalName: string;       // denormalized from Signal
  lineOfBusiness: "Sales Cloud" | "Services Cloud";
  createdOn: string;        // YYYY-MM-DD
  createdBy: string;
  status: "Active" | "Inactive";
  inUse: boolean;           // whether the flow is being used in the corresponding LoB
}

interface Signal {
  signalId: string;
  signalName: string;
  signalType: string;       // e.g. "Behavioral"
  lineOfBusiness: "Sales Cloud" | "Services Cloud";
  description: string;
  flowEligibility: "Eligible" | "Not Eligible";
  createdBy: string;
  createdOn: string;        // YYYY-MM-DD
}
```

**Message "In Use" status** is computed at runtime via formatter (not stored): `aFlows.some(f => f.messageId === sMessageId)`

**Signal "In Use" status** is computed at runtime via formatter (not stored): `aFlows.some(f => f.signalId === sSignalId)`

## Routing

| Route Pattern | Name | Target |
|---|---|---|
| `""` | dashboard | Dashboard — summary tiles, recent activity, active flows table |
| `engagement-flows` | engagementFlows | Full EF list with CRUD |
| `engagement-flows/create` | engagementFlowCreate | New EF (blank form) |
| `engagement-flows/create/{messageId}` | engagementFlowCreateFromMessage | New EF with message pre-selected |
| `engagement-flows/create-from-signal/{signalId}` | engagementFlowCreateFromSignal | New EF with signal pre-selected + LOB auto-filled |
| `engagement-flows/{flowId}/edit` | engagementFlowEdit | Edit existing EF |
| `library/messages` | messages | Messages list table |
| `library/signals` | signals | Signals list table |

Router target aggregation: `sap.m.App#appContent` inside `sap.tnt.ToolPage`

## Models

| Name | Type | Purpose |
|---|---|---|
| `data` | JSONModel | All app data: messages, engagementFlows, emailTemplates, signals. Loaded via fetch in Component.ts. `Component.dataLoaded` promise resolves when ready |
| `dashboardModel` | JSONModel | Local to Dashboard — computed tile counts + recent activity list |
| `editModel` | JSONModel | Local to EF Object Page — form state for create/edit, avoids mutating `data` prematurely |
| `viewModel` | JSONModel | Local to App controller — tracks selected nav key |
| `i18n` | ResourceModel | UI strings from `i18n/i18n.properties` |
| `device` | JSONModel | Device info from `sap.ui.Device` |

## UI Architecture

### Shell
- `sap.tnt.ToolPage` with `sap.f.ShellBar` header and `sap.tnt.SideNavigation`
- ShellBar shows SAP logo, "Orchestration Studio" title, menu button (toggles side nav), Joule/Notifications/Profile (visible but non-functional)
- Side navigation is collapsible via ShellBar menu button (`ToolPage.sideExpanded` toggle)
- Side nav items: Dashboard, Engagement Flows, Library > Messages, Library > Signals
- Route changes sync the selected nav key

### Dashboard
- No page header — `sap.m.ScrollContainer` wrapper (the side nav indicates the current page)
- 5 `sap.m.GenericTile` summary tiles: Active Flows, Inactive Flows, Messages In Use, Eligible Messages, Eligible Signals
- Tiles show `NumericContent` with value/scale (e.g. "6 /10") and navigate to relevant list pages on press
- Recent Activity: `sap.m.List` with `FeedListItem` showing 5 most recent items (flows + messages + signals merged, sorted by date)
- Active Engagement Flows table (filtered to Active status only) with Deactivate action
- All dashboard data computed in `_computeDashboardData()` from `data` model, set on local `dashboardModel`
- Awaits `Component.dataLoaded` promise on route match to handle async data loading

### List Pages (Engagement Flows, Messages, Signals)
- `sap.f.DynamicPage` with filter controls in the header (not `sap.ui.comp.FilterBar` — that requires OData metadata)
- `sap.m.Table` with `SingleSelectLeft` mode
- Toolbar buttons enable/disable based on selection
- Column order: identifying columns first, narrow status columns (with fixed `width`) in the middle, metadata (Created On, Created By) at the end

### Object Page (EF Create/Edit)
- `sap.uxap.ObjectPageLayout` with three sections: General Info (form), Message Details (read-only), Signal Details (read-only)
- Message Select is filtered to Eligible messages only
- Signal Select is required and filtered to Eligible signals matching the selected LOB
- Signal Select is disabled until a Line of Business is selected
- Message Details section appears when a message is selected
- Signal Details section appears when a signal is selected
- LOB change re-filters signal dropdown and clears mismatched signal
- Personalization tokens rendered as `sap.m.Token` controls
- Email preview via `sap.m.Dialog` containing `sap.ui.core.HTML`

### Email Preview
- HTML templates stored in `emailTemplates.json` with `{{tokenName}}` placeholders
- `formatter.processEmailTokens()` replaces placeholders with styled `<span>` elements (Fiori blue, rounded, inline)
- Rendered in a resizable/draggable dialog via `sap.ui.core.HTML`

## Dummy Data

- **12 messages:** 8 Eligible, 4 Not Eligible; 7 In Use, 5 Not In Use; Languages: EN/DE/FR/ES
- **10 flows:** 6 Active, 4 Inactive; 5 Sales Cloud, 5 Services Cloud; all with signals; 4 In Use, 6 Not In Use
- **10 signals:** 8 Eligible, 2 Not Eligible; 6 Sales Cloud, 4 Services Cloud
- **12 HTML email templates** with realistic Nexora-branded content
- Fictional company **"Nexora"** for all email branding (not SAP)
- Personalization tokens: `firstName`, `companyName`, `planName`, `renewalDate`, `lastLoginDate`

## Key Design Decisions

1. **`sap.f.DynamicPage` for filter bars** — `sap.ui.comp.FilterBar` needs OData metadata; DynamicPage header gives the same Fiori visual pattern with JSON model
2. **Computed "In Use" status** — derived from flows array via formatter, not stored redundantly
3. **Single `data` JSONModel** — simplifies cross-entity lookups; edit form uses separate `editModel` to avoid premature mutation
4. **Styled `<span>` for tokens in email preview** — more robust than web components inside `sap.ui.core.HTML`
5. **`sap.m.Token` for token display on object page** — `sap.webc.main.Tag` is not available in SAPUI5 1.145
6. **`OverflowToolbarButton` for ShellBar additionalContent** — `sap.m.Button` doesn't implement `sap.f.IShellBar`
7. **`MessageBox.confirm()` for confirmations** — simpler than a reusable fragment; used for Remove, Activate, Deactivate, Mark As Eligible
8. **No OData / no backend** — all state is in-memory JSONModel, mutations via array splice/push

## SAPUI5 Gotchas (learned during development)

- **Manifest v2:** `routing.config.async` property has been removed — do not include it
- **`sap-icon://library`** does not exist — use `sap-icon://folder` or similar
- **ShellBar `additionalContent`** only accepts controls implementing `sap.f.IShellBar` (e.g. `OverflowToolbarButton`)
- **Select with bound items** cannot also have static `<core:Item>` children — use `forceSelection="false"` and handle empty state in code
- **Expression bindings** must guard against null: `{= !!${editModel>/foo} && ${editModel>/foo}.length > 0 }`
- **Always use proper imports** for Filter/FilterOperator — never use global `sap.ui.model.Filter`
- **TypeScript event types:** use `Control$EventEvent` pattern (e.g. `SideNavigation$ItemSelectEvent`, `Table$SelectionChangeEvent`)
- **Async data loading race condition:** Router initializes before `fetch` completes — controllers that need data on first route match must await `Component.dataLoaded`
- **`sapUiSmallMargin` on panels causes horizontal overflow** — panels default to 100% width, so left+right margins push beyond the container. Use vertical-only margin classes and page-level padding instead

## Deployment

- **GitHub Pages** via GitHub Actions (`.github/workflows/deploy.yml`)
- Triggers on push to `main` — builds with `npm run build`, rewrites UI5 bootstrap to CDN URL, deploys `dist/` to Pages
- Live URL: `https://emartech.github.io/ux-studio-proto-mvp/index.html`
- Remote: `git@github.com:emartech/ux-studio-proto-mvp.git`

## Architecture Direction

The product definition specifies an **Adapter Layer on SAP BTP** as the preferred solution approach — a centralized control center that abstracts SAP Engagement Cloud APIs and provides a unified interface for LOB product integrations. This MVP prototype demonstrates the UX for that vision.
