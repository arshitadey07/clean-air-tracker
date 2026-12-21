# Clean Air Accountability Tracker

A working prototype that turns the CEEW/UrbanEmissions report *"How Robust are Urban
India's Clean Air Plans?"* into software instead of a PDF. It doesn't try to solve air
pollution — it solves the report's actual finding: **the plans themselves are badly
managed** (no single owner per action, no budgets, no source data used, no regional
coordination).

## What it does

- **Robustness score (0–100) per city**, built from the same 4 pillars the report used to
  audit all 102 real plans: legal mandate, accountability clarity, source-data
  integration, budgeting.
- **Action tracker** where every mitigation action needs ONE agency + ONE role
  (Planning / Implementing / Enforcing / Monitoring) instead of the ambiguous single
  "responsible agency" column the report found in the real plans.
- **Source-contribution chart** per city, from the report's real Table A3 data (ApNA
  programme).
- **Regional-risk flag**: auto-flags a city if >30% of its PM2.5 comes from outside the
  city boundary and its plan has no regional-coordination action — this is literally the
  report's Amritsar/Ludhiana example, reproduced as a rule.
- **Duplicate-plan flag**: flags cities that are (in real life) running an identical
  copy-pasted plan as other cities in their state (e.g. UP's 15 cities).
- **Live AQI** pulled from the WAQI public API, so you can eyeball whether low-scoring
  plans correlate with worse current air quality
  
