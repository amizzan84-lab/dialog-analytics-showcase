# Data Pipeline

## Simplified Flow

```mermaid
flowchart TD
    A["Interaction completed"]
    B["Privacy-aware event"]
    C["Validation and normalization"]
    D["Tenant-scoped aggregation"]
    E["Analytics API"]
    F["Dashboard and reports"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
```

## Event Layer

An analytics event can describe timing, installation, character, outcome, and
technical quality without exposing provider credentials or infrastructure
configuration.

## Aggregation Layer

Aggregation converts events into period summaries such as:

- conversations per day;
- peak-hour distributions;
- outcome percentages;
- topic rankings;
- usage by installation or location.

The exact production schemas, queries, retention rules, and classification
methods are intentionally outside the scope of this showcase.

## Delivery Layer

The customer dashboard receives only the authenticated tenant's result set.
Exports use the same authorization boundary as the visual API.
