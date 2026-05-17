---
name: infinityassurance-portfolio-site
description: 'Create and refine a portfolio website for Infinity Assurance (infinityassurance.ca) using myfinancialdoctors.com as a style and structure reference. Use when planning IA, writing website copy, building responsive pages, and preparing launch-ready content with SEO, contact details, and QA checks.'
argument-hint: 'Provide pages to include, preferred brand tone, and any extra services or compliance text.'
user-invocable: true
---

# Infinity Assurance Portfolio Website

## Outcome
Produce a complete, launch-ready portfolio website plan and implementation package for Infinity Assurance at infinityassurance.ca, using myfinancialdoctors.com as a structural and style reference (without copying protected text or assets).

Default business details to include unless overridden:
- Address: 5 Gianmarco Way, Maple, ON, L6A 3J4
- Phone: 647-770-0450

## When To Use
Use this skill when the request includes any of the following:
- Build a company portfolio website for Infinity Assurance
- Create a site inspired by myfinancialdoctors.com
- Generate page structure, copy, and UI direction for insurance/financial services
- Prepare SEO metadata, contact sections, and launch checklist

## Required Inputs
Collect or confirm these inputs before implementation:
- Target stack: static HTML/CSS/JS, React, Next.js, WordPress, or other
- Required pages: for example Home, About, Services, Contact, FAQ
- Brand direction: tone, colors, typography, logo availability
- Compliance/legal text needs: disclaimers, privacy policy, terms
- Lead capture needs: contact form fields, CTA goals, analytics tools

If some inputs are missing, proceed with sensible defaults and mark assumptions clearly.

## Workflow
1. Define scope and assumptions.
- Confirm this is a portfolio/presence site (not a full client portal).
- Lock primary objective: trust-building and lead generation.
- Capture assumptions in a short list.

2. Analyze reference website and extract reusable patterns.
- Study myfinancialdoctors.com for layout patterns, section ordering, CTA placement, trust blocks, and service framing.
- Recreate pattern intent only; do not copy proprietary text, images, or branding.
- Build a pattern map: hero, social proof, services grid, about summary, contact CTA, footer.

3. Build site architecture.
- Create page map and navigation hierarchy.
- Define section-by-section wireframe for each page.
- Map each page to one primary CTA.

4. Produce copy and content model.
- Draft concise, benefit-led copy for each section.
- Add local trust cues for Maple, ON service area where relevant.
- Ensure contact details are present and consistent in header, contact block, and footer.

5. Implement visual and responsive system.
- Define style tokens: color palette, type scale, spacing, buttons, cards, forms.
- Implement desktop and mobile layouts with clear reading flow.
- Ensure accessibility fundamentals (contrast, heading order, alt text intent, focus states).

6. Add SEO and conversion essentials.
- Write title/meta for each page.
- Add local business references in copy and contact page.
- Ensure CTA clarity: call now, request consultation, or submit form.

7. Validate and harden.
- Run content QA for tone consistency, spelling, phone/address accuracy, and broken links.
- Run technical QA for responsiveness, load performance basics, semantic markup, and accessibility spot checks.
- Prepare launch handoff: page list, assets needed, and unresolved decisions.

## Decision Points
At each decision point, choose one explicit path and document why.

- Scope depth:
- Quick MVP (single-page + contact) for fast launch.
- Full multi-page portfolio for stronger SEO and service clarity.

- Visual direction:
- Conservative professional style for trust-first positioning.
- Modern premium style for differentiated brand feel.

- Lead capture model:
- Phone-first conversion emphasis.
- Form-first conversion with qualification fields.

- Content certainty:
- If service details are incomplete, publish with placeholder-safe copy and an assumptions log.
- If service details are complete, produce final production copy.

## Quality Criteria (Completion Checks)
The skill output is complete only when all checks pass:
- Includes a clear sitemap and per-page section plan
- Uses Infinity Assurance business details consistently
- Avoids direct copying from myfinancialdoctors.com
- Provides mobile and desktop-ready layout guidance
- Includes page-level SEO metadata recommendations
- Includes CTA strategy and lead capture path
- Includes a launch QA checklist with pass/fail results

## Deliverables
Return output in this order:
1. Assumptions and chosen decision paths
2. Sitemap and navigation
3. Page-by-page wireframe/section blueprint
4. Draft copy blocks (hero, services, about, trust, contact)
5. Visual style direction and component guidance
6. SEO metadata set
7. QA checklist and outstanding open items

## Example Prompts
- Build a 5-page Infinity Assurance portfolio website using this skill, with a conservative professional visual style and phone-first conversion.
- Create MVP one-page website content for Infinity Assurance inspired by myfinancialdoctors.com, including SEO metadata and launch checklist.
- Generate Home and Services pages for infinityassurance.ca with Maple-local trust messaging and contact-first CTAs.

## Related Skills
- Use `/infinityassurance-website-qa` to run a production QA audit and release recommendation after implementation.
- Use `/infinityassurance-regression-smoke-tests` for quick route and CTA regression checks after each change.
