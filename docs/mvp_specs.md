# MVP Scope

# Entities

## Message

- A message is an email campaign created in SAP Engagement Cloud (previously SAP Emarsys)
- Messages may contain personalization tokens.
  - Personalization tokens are displayed as `sap.m.Token` controls (note: `sap.webc.main.Tag` is not available in SAPUI5 1.145)
  - Personalization Token: Placeholders for contact data fields. When a contact receives an email, they will see information specific to them at the token’s location.
- Messages can be shown as an HTML render preview of their content
  - Preview is available both on the Messages list page and the Engagement Flow object page
- Message meta information:
  - Language
  - Subject Line
  - From (name)
  - From (email address)
  - Preheader
  - Created By
  - Created On
- Messages can be marked as eligible or not eligible to be used in Engagement Flows
  - Once marked eligible, the user can select a message from the Engagement Flow creation flow
  - Eligible messages can be marked back as not eligible

## Engagement Flow

- Activating / deactivating a flow: The user can activate/deactivate a flow, which allows the flow to be used in the selected Line of Business or not
- An Engagement Flow must have a Signal attached to it
  - Signal selection is required when creating or editing a flow
  - Signal selection is disabled until a Line of Business is selected
  - Signals are filtered by LOB — only signals matching the flow's Line of Business are available for selection
  - When changing LOB, the signal selection is re-filtered; a previously selected signal is cleared if it doesn't match the new LOB

## Signal

- A signal is a behavioral trigger/event captured from SAP systems (e.g., quote accepted, case opened, form submitted)
- Signals are scoped to a Line of Business (Sales Cloud or Services Cloud)
- Signal meta information:
  - Signal Name
  - Signal Type (e.g., Behavioral)
  - Line of Business
  - Description
  - Created By
  - Created On
- Signals can be marked as eligible or not eligible to be used in Engagement Flows
  - Once marked eligible, the user can select a signal from the Engagement Flow creation/edit flow
  - Eligible signals can be marked back as not eligible

# Patterns

- Use shellbar: [https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/shell-bar/](https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/shell-bar/)
  - Use the provided SAP logo in /branding/sap\_logo.svg
  - Use “Orchestration Studio” as Product identifier
  - Browser tab title: “SAP Orchestration Studio”
  - SAP logo used as favicon
  - Do not include:
    - Search bar
  - Include:
    - Joule: Launches SAP’s AI assistant, Joule.
    - Notifications
    - Help
    - Profile
- Navigation must use ui5-side-navigation: [https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/side-navigation/](https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/side-navigation/)
  - It must be collapsable via the ShellBar menu button
  - Selected item syncs with the current route
- Tables must have filter bars. Using `sap.f.DynamicPage` with filter controls in the header (not `sap.ui.comp.FilterBar` — that requires OData metadata not available in this JSON-only prototype)
- Tables default sort by Created On (descending)
- Destructive/state-change actions show a confirmation dialog, followed by a success toast message
- Contradictory actions must be disabled based on the current state of the selected item:
  - Eligible messages: “Mark As Eligible” disabled, “Mark As Not Eligible” and “Create Engagement Flow” enabled
  - Not Eligible messages: “Mark As Not Eligible” disabled, “Mark As Eligible” enabled, “Create Engagement Flow” disabled
  - Eligible signals: “Mark As Eligible” disabled, “Mark As Not Eligible” and “Create Engagement Flow” enabled
  - Not Eligible signals: “Mark As Not Eligible” disabled, “Mark As Eligible” enabled, “Create Engagement Flow” disabled
  - Active flows: “Activate” disabled, “Deactivate” enabled
  - Inactive flows: “Deactivate” disabled, “Activate” enabled

# Navigation

- Dashboard
- Engagement Flows
- Library
  - Messages
  - Signals

# Dashboard

- No page header (the side navigation indicates the current page)
- Summary tiles showing key metrics (clickable — navigate to relevant list pages):
  - Active Flows (count / total)
  - Inactive Flows (count / total)
  - Messages In Use (count / total)
  - Eligible Messages (count / total)
  - Eligible Signals (count / total)
- Recent Activity feed: 5 most recent items (flows + messages + signals merged, sorted by date) showing creator, action, and timestamp
- Active Engagement Flows table (filtered to Active status only) — includes Signal Name column
- User can deactivate active flows directly from the dashboard

# Engagement Flows

- Engagement Flows in table
- Table must have a filter bar. Columns: Engagement Flow Name, Message Name, Signal Name, Line of Business, Status, In Use, Created On, Created By
  - In Use column: boolean checkmark (`sap.ui.core.Icon` with `sap-icon://accept`) — indicates whether the flow is being used in the corresponding LoB. Empty when not in use.
  - Filter controls: Name search, Line of Business select, Status select
  - Status values: Inactive, Active
  - Line of Business values: Sales Cloud, Services Cloud

## Engagement Flow Actions

- Create
- Edit
- Remove
- Activate / Deactivate

### Create Engagement Flow

- Utilize simple object page and object create flow: [https://www.sap.com/design-system/fiori-design-web/foundations/best-practices/global-patterns/object-handling/manage-simple-objects](https://www.sap.com/design-system/fiori-design-web/foundations/best-practices/global-patterns/object-handling/manage-simple-objects)
- The user should be able to
  - Define Engagement Flow name
  - Select a Line of Business
    - Values: Sales Cloud, Services Cloud
  - Select a message (only Eligible messages shown)
  - Once selected
    - Button to open the HTML render of the message
    - Display meta information
    - Display personalization tokens
  - Select a signal (required — only Eligible signals matching the selected LOB are shown; disabled until LOB is selected)
  - Once a signal is selected, display signal details (name, type, LOB, description)

### Edit Engagement Flow

- Utilize simple object page
- User can change:
  - Engagement Flow name
  - Change Line of Business
  - Change selected message
  - Change or remove selected signal
- Footer actions: Save, Activate/Deactivate (context-dependent), Cancel

### Remove Engagement Flow

- Remove Engagement Flow
- The contained message should remain untouched

### Activate / Deactivate Engagement Flow

- User can activate / deactivate a flow from the table, the object page, and the dashboard


# Library

## Messages

* Messages in table
* Columns: Message Name, Language, Status, Flow Eligibility, Created On, Created By
  * Filter controls: Name search, Status select, Flow Eligibility select
  * Status values: In Use, Not In Use (computed — "In Use" if message is referenced by any Engagement Flow)
  * Flow Eligibility values: Eligible, Not Eligible

### Message Actions

- Preview Email — opens HTML render of the selected message in a dialog
- Mark As Eligible — marks a not-eligible message as eligible for engagement flows
- Mark As Not Eligible — marks an eligible message as not eligible for engagement flows
- Create Engagement Flow from message — navigates to Engagement Flow creation with the message pre-selected (only available for Eligible messages)

## Signals

* Signals in table
* Columns: Signal Name, Line of Business, Status, Flow Eligibility, Created On, Created By
  * Filter controls: Name search, Line of Business select, Flow Eligibility select, Status select
  * Status values: In Use, Not In Use (computed — "In Use" if signal is referenced by any Engagement Flow)
  * Flow Eligibility values: Eligible, Not Eligible

### Signal Actions

- Mark As Eligible — marks a not-eligible signal as eligible for engagement flows
- Mark As Not Eligible — marks an eligible signal as not eligible for engagement flows
- Create Engagement Flow from signal — navigates to Engagement Flow creation with the signal pre-selected and LOB auto-filled (only available for Eligible signals)