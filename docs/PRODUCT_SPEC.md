# Product spec

## Purpose

Proofwork shows how a professional thinks, not only what their title says. The first audience is recruiters and hiring managers reading Nguyễn Thái Hoàng's portfolio. They should be able to see, within a minute per project, what the problem was, what he personally did, which options he weighed, what he decided and why, and what the evidence is.

The app is shaped as a platform (discovery, profiles, saving, a composer) so the portfolio reads as a product, and so the composer can show the same case-study framework to anyone who wants to use it.

## Users

| User | Need | Where |
|---|---|---|
| Recruiter / HR | Judge thinking quickly, check evidence | Explore, project page, profile |
| Hiring manager | Read a case study in depth | Project page with table of contents |
| Visitor writing their own case study | Structured template, preview, local publish | Create, My Portfolio |
| Owner | Show four projects with honest labels | Seed data in `js/seed/owner.js` |

## Routes

| Route | View |
|---|---|
| `#/explore` | Discovery: discipline chips, industry/skill/type/level filters, sort, search (`?q=`), featured project, 12 per page |
| `#/projects/:slug` | Case study: facts, cover, sticky table of contents, blocks, skills, evidence note, more from author, related |
| `#/professionals` | People: search, discipline chips, filters |
| `#/profile/:username` | Profile: projects, about (approach steps), skills linked to projects, collections (own profile only). `me` is the local profile |
| `#/saved` | Saved library: search, collections (create, rename, delete) |
| `#/portfolio` | Own projects: published and drafts, edit, preview, duplicate, publish/unpublish, delete |
| `#/create`, `#/edit/:id` | Composer, 4 steps |
| `#/settings` | Local profile, show/hide demo content, export/import JSON, reset |

## Case-study framework

13 sections: summary, context, problem, objective, my contribution, research and analysis, decision, solution, execution, results, trade-offs and limitations, learnings, evidence. Not every project needs all of them; the composer suggests a question for each.

## Composer

1. Basics: title, summary (300 characters), discipline, industry, project type, project status, role, skills, cover (uploaded image downscaled in the browser, or a generated cover).
2. Case study: 7 templates (product, data analysis, credit risk, strategy, process, market research, technology) or blank. 14 block types: heading, paragraph, list, metric, image, quote, table, process, tree, timeline, code, link, document, divider.
3. Evidence and confidentiality: classification (real public, real anonymised, personal, academic, hypothetical) and a 6-item confidentiality checklist.
4. Preview at desktop or 390 px width, list of blocking problems, publish.

Drafts autosave 600 ms after the last change, once there is content. Refreshing `#/edit/:id?step=n` restores the draft at that step.

Publishing requires: title, summary, discipline, at least one non-heading block with content, alt text on every image, an evidence classification, and a completed confidentiality review.

## Honesty rules

- Demo users and projects are fictional and labelled "Minh họa" on cards, project pages and profiles. They can be hidden.
- Demo projects show seeded like/view counts; real projects show only counts from this browser.
- Every metric block shows its basis: actual, simulated, estimated, proposed, or self-reported.
- There is no "verified" badge anywhere. Project pages state that Proofwork does not verify projects.
- No passwords are asked for. The local profile is not an account.

## Out of scope (for now)

- Accounts, server storage, sharing projects between people.
- Comments, messaging, notifications.
- Real verification of employers or results.

## Known limitations

- 17 projects in total (4 real, 13 demo); the brief asked for at least 18.
- localStorage holds roughly 5 MB, which limits uploaded images. Images are compressed to JPEG before saving and the app reports when storage is full.
- Search is a simple accent-insensitive substring match, not ranked by relevance.
- Inter loads from Google Fonts; offline it falls back to the system sans-serif.
