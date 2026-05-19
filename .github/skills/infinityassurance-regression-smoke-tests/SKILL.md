---
name: infinityassurance-regression-smoke-tests
description: 'Run fast regression smoke tests for the Infinity Assurance website after code or content changes. Use for route health, CTA integrity, phone/address consistency, and quick release confidence checks.'
argument-hint: 'Provide base URL and whether to run quick smoke or expanded smoke checks.'
user-invocable: true
---

# Infinity Assurance Regression Smoke Tests

## Outcome
Execute a repeatable smoke-test pass in minutes and return a concise pass/fail report with actionable failures.

## When To Use
Use this skill when you need to:
- Validate recent edits quickly before commit or deploy
- Catch broken routes and missing CTA content
- Confirm phone-first contact details remain correct
- Perform a rapid confidence check after merges

## Inputs
- Base URL: default `http://localhost:3001`
- Mode: `quick` (default) or `expanded`
- Changed scope: optional list of pages or features touched

## Baseline Facts (Must Match)
- Phone: `647-770-0450`
- Address lines:
- `5 Gianmarco Way`
- `Maple, ON`
- `L6A 3J4`

## Test Modes
### Quick Smoke (Default)
1. Route health:
- `GET /`, `/about`, `/services`, `/contact`, `/faq`, `/testimonials`, `/blog`, `/privacy`, `/terms` must return `200`.

2. Homepage CTA integrity:
- Homepage must include phone CTA.
- Homepage must include separate Address block.
- Homepage must not contain the old combined one-line CTA sentence (`Call ... or visit ...`).

3. Contact page consistency:
- Must include phone number.
- Must include all three address lines.
- Must not include an HTML form when phone-first mode is intended.

4. Testimonials copy sanity:
- Page renders with non-placeholder heading and body.

### Expanded Smoke
Includes all Quick Smoke checks plus:
1. Navigation consistency:
- Main nav links present and resolving.

2. Metadata checks:
- Each page has non-empty `<title>` and `<meta name="description">`.

3. Static assets:
- CSS and JS assets return `200`.

4. Known-risk checks:
- No runtime template errors in key routes.

## Suggested Command Patterns (PowerShell)
Use these patterns and adapt as needed.

1. Route status check:
```powershell
$base='http://localhost:3001'
$paths='/', '/about','/services','/contact','/faq','/testimonials','/blog','/privacy','/terms'
$paths | ForEach-Object {
  $r=Invoke-WebRequest "$base$_" -UseBasicParsing
  [PSCustomObject]@{ Path=$_; Status=$r.StatusCode }
} | Format-Table -AutoSize
```

2. Homepage CTA checks:
```powershell
$h=Invoke-WebRequest 'http://localhost:3001/' -UseBasicParsing
[PSCustomObject]@{
  HasPhone=$h.Content.Contains('647-770-0450')
  HasAddressBlock=$h.Content.Contains('<span class="eyebrow">Address</span>')
  HasOldCombinedSentence=$h.Content.Contains('Call <a href="tel:6477700450">647-770-0450</a> or visit')
}
```

3. Contact page checks:
```powershell
$c=Invoke-WebRequest 'http://localhost:3001/contact' -UseBasicParsing
[PSCustomObject]@{
  HasPhone=$c.Content.Contains('647-770-0450')
  HasAddress1=$c.Content.Contains('5 Gianmarco Way')
  HasAddress2=$c.Content.Contains('Maple, ON')
  HasAddress3=$c.Content.Contains('L6A 3J4')
  HasForm=$c.Content.Contains('<form')
}
```

## Failure Handling
When a check fails:
1. Record exact failing assertion.
2. Record impacted page/route.
3. Assign severity:
- Blocker: broken route, runtime error, missing phone CTA/contact details.
- High: CTA regression or major layout break.
- Medium: copy mismatch, metadata gap.
- Low: minor visual inconsistency.
4. Propose smallest safe fix.
5. Re-run only impacted checks, then full quick smoke.

## Completion Criteria
Smoke run is complete only when:
- All required checks pass for selected mode
- Any failures include severity and fix suggestion
- A clear final verdict is given: `Pass` or `Fail`

## Deliverable Format
Return output in this order:
1. Mode and base URL
2. Test summary (pass count / fail count)
3. Failed checks with severity and fix guidance
4. Final verdict

## Example Prompts
- Run quick smoke tests on `http://localhost:3001` after my latest CTA edits.
- Run expanded smoke tests and list only failed checks with fixes.
- Validate phone/address regressions on Home and Contact after content updates.

## Related Skills
- `/infinityassurance-portfolio-site` for implementation workflows.
- `/infinityassurance-website-qa` for full pre-launch QA and go/no-go decisions.
