---
name: infinityassurance-website-qa
description: 'Run production-quality assurance for the Infinity Assurance website. Use for pre-launch QA, bug triage, responsiveness checks, accessibility checks, SEO validation, and release go/no-go decisions.'
argument-hint: 'Provide target environment, pages to audit, and release timeline.'
user-invocable: true
---

# Infinity Assurance Website QA

## Outcome
Produce a release-ready QA report for infinityassurance.ca with clear pass/fail results, prioritized issues, and an explicit go/no-go recommendation.

## When To Use
Use this skill when you need to:
- Validate website quality before launch or update
- Run a full QA sweep after content or layout changes
- Confirm mobile and desktop behavior
- Verify local business details and trust messaging accuracy
- Prepare a stakeholder-ready release decision

## Required Inputs
Collect or confirm before running QA:
- Environment URL (local, staging, or production)
- Page list to test (default full site)
- Device targets (desktop, tablet, mobile)
- Browser targets (default modern Chromium + Safari/Firefox guidance)
- Release date or urgency

Default business facts for validation:
- Phone: 647-770-0450
- Address lines:
- 5 Gianmarco Way
- Maple, ON
- L6A 3J4

## QA Workflow
1. Define test scope.
- Confirm audited pages and environment.
- Confirm if this is full regression or targeted checks.

2. Smoke test routes.
- Verify all required routes return expected status codes.
- Confirm not-found behavior is intentional.
- Confirm navigation links resolve correctly.

3. Content accuracy and brand checks.
- Verify company name, phone number, and address format across header, CTA blocks, contact page, and footer.
- Check copy for clarity, grammar, and consistency.
- Flag placeholder or draft language.

4. Conversion path checks.
- Verify primary CTA visibility on key pages.
- Confirm phone-first flow is obvious on desktop and mobile.
- Verify CTA labels are consistent and action-oriented.

5. Responsive and visual checks.
- Validate layout at common breakpoints.
- Confirm no overlap, clipping, or unreadable text.
- Verify button hit areas and navigation usability on small screens.

6. Accessibility baseline checks.
- Verify heading order and semantic structure.
- Check color contrast for primary text and CTA elements.
- Confirm keyboard focus visibility and basic tab navigation.
- Validate meaningful link text and image alt strategy.

7. SEO and metadata checks.
- Confirm unique page titles and meta descriptions.
- Verify crawlable internal linking structure.
- Confirm contact/location signals are present where relevant.

8. Performance and hardening checks.
- Check obvious render-blocking issues and oversized assets.
- Confirm static assets load without errors.
- Validate key security headers/config defaults in app responses.

9. Triage and release decision.
- Classify findings as Blocker, High, Medium, Low.
- Mark each item with owner, page, and recommended fix.
- Issue a final recommendation: Go, Go with Conditions, or No-Go.

## Decision Rules
- No-Go:
- Any broken core route, missing critical contact details, severe accessibility failure, or broken primary CTA.

- Go with Conditions:
- Medium/low issues remain but none block trust, conversion, or legal/compliance basics.

- Go:
- No blockers/high issues and core journey is stable across tested devices.

## Completion Criteria
A QA run is complete only when all are present:
- Page-by-page pass/fail matrix
- Prioritized issue list with severity
- Mobile and desktop validation notes
- SEO and accessibility summary
- Explicit release recommendation with rationale

## Deliverables
Return output in this order:
1. Scope and assumptions
2. Tested pages/devices
3. Findings by severity (Blocker to Low)
4. Quick-win fixes and longer-term improvements
5. Final release recommendation

## Example Prompts
- Run full production QA on this Infinity Assurance site and return a go/no-go report.
- Audit only Home, Services, and Contact for phone-first conversion quality and mobile UX.
- Validate SEO, accessibility, and trust signals after recent copy and CTA updates.

## Related Skills
- Use `/infinityassurance-regression-smoke-tests` for fast post-change verification.
- Use `/infinityassurance-portfolio-site` for build and content workflows.
