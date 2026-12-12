<<<<<<< HEAD
# itmp-frontend-workspace
create angular app to work on migrate from angular 18 to latest versions
=======
# ITMP Frontend Workspace

Angular 18 + Nx monorepo structured with a domain-driven building-block architecture covering the quote, application, underwriting, policy binding, and claims lifecycle, designed to support incremental migration toward Angular 22.

## Workspace Structure

- `apps/oe/` — Order-entry / channel applications (including `quote-buy-travel-direct-asia-sg`, `quote-buy-travel-expert-asia-sg`, `quote-buy-motor-expert-asia-sg`, `policy-amendment-expert-asia-sg`, and `policy-search-expert-asia-sg`)
- `apps/building-block-documentation-app/` — Building-block documentation application
- `libs/shared/policy-flow/` — Domain models (`QuoteDraft`, `PolicyApplicationData`, `UnderwriterDecision`, `ClaimRecord`, `PolicyJourneyState`), `SharedPolicyFlowPolicyFlowModule`, and `PolicyFlowService`
- `libs/building-blocks/quote-wizard/` — Reactive quote configurator and live SGD premium calculator
- `libs/building-blocks/insurance-application/` — Applicant details, referral declaration check, and policy submission/binding
- `libs/building-blocks/underwriter-dashboard/` — Underwriter review workbench for approving, referring, or declining flagged applications
- `libs/building-blocks/claims-management/` — Incident claim submission and claim tracking against bound policies

## Workspace & Development Commands

Run all commands from the workspace root (`/c/dev/kiran-works/itmp-frontend-workspace`):

```bash
# Clear stale Nx cache and list all registered projects in the graph
rm -rf .nx
NX_DAEMON=false ./node_modules/.bin/nx show projects

# Start the Travel Direct SG development server (http://localhost:4210)
NX_DAEMON=false ./node_modules/.bin/nx develop oe-quote-buy-travel-direct-asia-sg

# Build a specific app or library
NX_DAEMON=false ./node_modules/.bin/nx build oe-quote-buy-travel-direct-asia-sg
NX_DAEMON=false ./node_modules/.bin/nx build shared-policy-flow-policy-flow

# Run unit tests for a project
NX_DAEMON=false ./node_modules/.bin/nx test building-blocks-quote-wizard-quote-wizard
>>>>>>> 58ffa13 (feat(policy-flow): add quote, application, underwriting, and claims building blocks)
