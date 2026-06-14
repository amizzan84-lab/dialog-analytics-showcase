# Dialog Analytics Showcase

> **A privacy-safe analytics experience for conversational installations.**

[Official website](https://dialogexperience.com)

This repository presents the analytics product thinking, interaction design, and
frontend implementation behind a customer-facing conversational intelligence
dashboard.

The commercial platform is proprietary. This showcase contains a standalone
React demo backed exclusively by synthetic data.

## Product Preview

The dashboard helps operators understand:

- conversation volume and growth;
- resolution and assisted-interaction rates;
- recurring topics and knowledge opportunities;
- peak days and hours;
- usage distribution across locations;
- concise, decision-oriented highlights.

Run the included demo to explore 7, 30, and 90-day views and export a synthetic
JSON snapshot.

## Why Analytics Matters

Conversational installations generate more than message counts. Their data can
show what visitors need, where knowledge is incomplete, which touchpoints create
the most value, and when human support is most useful.

The interface turns those signals into a compact operational view designed for
non-technical customer teams.

## Product Principles

- **Useful at first glance:** key metrics appear before detailed charts.
- **Context over vanity metrics:** trends include comparisons and explanations.
- **Actionable signals:** topics, timing, outcomes, and locations are connected.
- **Privacy by design:** analytics are aggregated and tenant-scoped.
- **Responsive delivery:** the same dashboard works across desktop and mobile.

## Simplified Architecture

```mermaid
flowchart LR
    EVENTS["Conversation events"]
    PIPELINE["Aggregation pipeline"]
    TENANT["Tenant-scoped analytics API"]
    DASHBOARD["Customer dashboard"]
    REPORTS["Exports and reports"]

    EVENTS --> PIPELINE
    PIPELINE --> TENANT
    TENANT --> DASHBOARD
    TENANT --> REPORTS
```

The diagram is intentionally simplified and does not reproduce production
topology, schemas, endpoints, or deployment details.

## Included Demo

The `src/` application includes:

- responsive React and TypeScript UI;
- interactive period switching;
- native SVG trend visualization;
- outcome distribution;
- topic ranking;
- engagement heatmap;
- usage by location;
- synthetic JSON export.

No backend or external service is required.

```bash
npm install
npm run dev
```

## Selected Technologies

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Interface | Responsive CSS, accessible native controls |
| Visualization | SVG, CSS gradients, semantic HTML |
| Production context | Python, FastAPI, PostgreSQL, Supabase |
| Delivery context | Docker, reverse proxy, GitHub Actions |

## Privacy And Security

The production design follows several non-negotiable rules:

- the authenticated identity determines the tenant server-side;
- the browser cannot select an arbitrary customer identifier;
- all queries and exports apply the same tenant boundary;
- conversational text is minimized in analytics views;
- secrets and privileged database credentials remain server-side;
- logs avoid access tokens and unnecessary personal data.

See [Privacy and tenant isolation](docs/privacy-and-tenant-isolation.md).

## Intentionally Not Included

This showcase does **not** contain:

- customer names, configurations, transcripts, or usage records;
- production source code or proprietary business logic;
- real database schemas, table names, queries, or row-level policies;
- authentication implementation or administrative workflows;
- endpoints, domains, infrastructure topology, or deployment commands;
- credentials, tokens, keys, environment files, or provider configuration;
- billing data, prices, payment details, or subscription records;
- exact aggregation rules, retention settings, or internal alert thresholds.

All organizations, locations, metrics, topics, timestamps, and outcomes in the
demo are fictional and generated for portfolio communication.

## Case Studies

| Document | Focus |
| --- | --- |
| [Analytics product](docs/analytics-product.md) | Product goals, information hierarchy, and interaction model |
| [Privacy and tenant isolation](docs/privacy-and-tenant-isolation.md) | Security boundaries and privacy principles |
| [Data pipeline](docs/data-pipeline.md) | Simplified event-to-insight workflow |

## License And Scope

**All rights reserved. This repository is provided for portfolio review and
technical evaluation only. It is not an open-source distribution of the
commercial Dialog Experience platform.**

See [LICENSE.md](LICENSE.md).
