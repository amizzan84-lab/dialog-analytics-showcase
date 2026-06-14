# Privacy And Tenant Isolation

Conversational analytics may originate from free-form visitor interactions.
That makes tenant isolation and data minimization core product requirements.

## Tenant Boundary

In the production architecture, the backend derives the organization scope from
the authenticated identity. A customer identifier supplied by the browser is
never treated as authorization.

Every analytics query, detail view, and export applies the same server-side
tenant boundary.

## Data Minimization

The primary analytics experience favors aggregates:

- counts and trends;
- topic frequencies;
- time distributions;
- outcome categories;
- location-level usage.

Raw text is not required for most dashboard decisions. When detailed review is
appropriate, access should be explicit, limited, and auditable.

## Showcase Dataset

This repository contains no copied or transformed production records. The demo
uses hand-authored fictional locations, topics, time series, and outcome rates.

It also excludes authentication, database access, operational endpoints,
environment configuration, and infrastructure details.
