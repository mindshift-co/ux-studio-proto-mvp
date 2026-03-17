# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Orchestration Studio** — an MVP web application to be used alongside SAP Engagement Cloud (formerly SAP Emarsys). It provides a control center for managing email campaigns (Messages) and Engagement Flows across SAP Lines of Business (Sales Cloud, Services Cloud for now).

This repository is in the **pre-development/specification phase**. No source code, build tooling, or package manager has been initialized yet. All current content is requirements documentation and branding assets.

## Repository Structure

- `docs/product_definition.md` — comprehensive product definition (stakeholders, use cases, requirements, solution approaches)
- `docs/mvp_specs.md` — MVP scope: entities, pages, navigation, and UI component specifications
- `branding/sap_logo.svg` — SAP logo for the shell bar

## Domain Model

**Messages** — email campaigns from SAP Engagement Cloud. Have metadata (language, subject, from name/email, preheader, creator, date), may contain personalization tokens, can be rendered as HTML preview, and can be marked as flow-eligible.

**Engagement Flows** — orchestrations that associate a Message with a Line of Business (Sales Cloud or Services Cloud). Support CRUD operations and activation/deactivation.

## Key UI Specifications

- **Design system:** SAP Fiori — use [UI5 Web Components](https://sap.github.io/ui5-webcomponents/)
- **Shell bar:** `ui5-shell-bar` with SAP logo (`/branding/sap_logo.svg`), product name "Orchestration Studio", Joule AI launcher, notifications, help, profile. No search bar.
- **Navigation:** `ui5-side-navigation` with pages: Dashboard, Engagement Flows, Library > Messages
- **Personalization tokens:** display as `ui5-tag` components
- **Filter bars:** all tables must have a `ui5-filter-bar`
- **Object pages:** follow SAP Fiori "manage simple objects" pattern for Engagement Flow create/edit

## Pages

### Dashboard
- Displays "Active Engagement Flows"

### Engagement Flows
- **Table columns:** Engagement Flow Name, Message Name, Line of Business, Created On, Created By, Status
  - Status values: Active, Inactive
  - Line of Business values: Sales Cloud, Services Cloud
- **Actions:** Create, Edit, Remove, Activate/Deactivate (from table and object page)
- **Create/Edit:** simple object page — set name, select LoB, select message; once message selected show HTML preview button + meta info
- **Remove:** deletes the flow but leaves the contained message untouched

### Library > Messages
- **Table columns:** Message Name, Created On, Created By, Status, Flow Eligibility
  - Status values: In Use, Not In Use
  - Flow Eligibility values: Eligible, Not Eligible
- **Actions:** Mark As Eligible, Create Engagement Flow from message

## Architecture Direction

The product definition specifies an **Adapter Layer on SAP BTP** as the preferred solution approach — a centralized control center that abstracts SAP Engagement Cloud APIs and provides a unified interface for LOB product integrations.
