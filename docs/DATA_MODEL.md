# Data model

## Two sources

1. **Seed** (`js/seed/owner.js`, `js/seed/demo.js`, normalised in `js/seed-data.js`): the owner's 4 projects and the demo content. Loaded from code on every start, frozen, never written to storage, not editable from the UI.
2. **Local state**: everything the visitor creates, in `localStorage` under `proofwork:v1`.

## Local state (schema 1)

```json
{
  "app": "proofwork",
  "schema": 1,
  "me": User,
  "projects": [Project],
  "interactions": [Interaction],
  "collections": [Collection],
  "viewCounts": { "<projectId>": 3 },
  "prefs": { "showDemo": true }
}
```

### User

`id` (`me` for the local profile), `username`, `displayName`, `headline`, `role`, `bio`, `location`, `discipline`, `industry`, `level`, `avatar` (data URL or empty), `skills[]`, `links[{label, url}]`, `createdAt`, `updatedAt`. Seed users also have `approach[[title, text]]` and `demo`.

### Project

`id`, `slug` (unique), `authorId` (always `me` in local state), `title`, `summary`, `category`, `industry`, `projectType`, `projectStatus` (completed, ongoing, live, proposal), `authorRole`, `skills[]`, `cover` (`{type:'image', src, alt}` or `{type:'generated', kind, accent, label}`), `contentBlocks[]`, `evidenceClassification`, `confidentialityStatus` (unreviewed, reviewed), `status` (draft, published), `publishedAt`, `createdAt`, `updatedAt`. Seed projects add `rank`, `seed`, `demo`, `demoStats`.

### Content block

`{ id, projectId, type, position, content }`. Content shape per type:

| Type | Content |
|---|---|
| heading | `text`, `section`, `level` (2 or 3) |
| paragraph | `text` |
| list | `items[]`, `ordered` |
| metric | `items[{value, label, basis, note}]`, basis ∈ actual, simulated, estimated, proposed, self |
| image | `src`, `alt`, `caption` |
| quote | `text`, `cite` |
| table | `caption`, `columns[]`, `rows[][]` |
| process | `steps[{title, text}]` |
| timeline | `items[{when, title, text}]` |
| tree | `caption`, `root{label, note, children[]}` |
| code | `lang`, `code`, `caption` |
| link | `title`, `url`, `description` |
| document | `title`, `url`, `note` |
| divider | — |

### Interaction

`{ id, userId: 'me', targetId, type, createdAt }`, type ∈ save, appreciate, follow. Toggling removes the record.

### Collection

`{ id, name, projectIds[], createdAt }`. Adding a project to a collection also saves it.

## Validation (`js/utils/validate.js`)

- Every string is trimmed and length-capped; unknown keys are dropped.
- URLs must be `http:` or `https:`; anything else (including `javascript:`) is removed.
- Images must be `assets/…` paths or `data:image/(png|jpeg|webp);base64` up to about 3 MB.
- Taxonomy values not in `js/taxonomy.js` become empty.
- On load the check is lenient: bad items are dropped and the original is kept as `proofwork:v1:backup-<time>`.
- On import the check is strict: wrong `app`, wrong `schema`, or any invalid item rejects the whole file and nothing changes.
- All text reaches the page through `textContent`; there is no `innerHTML` with user data.

## Storage behaviour

- `store.commit()` applies a change, writes it, and rolls back if the write fails (`StorageFullError`).
- Changes from another tab are picked up through the `storage` event.

## Repository layer

Views never touch storage directly. They call `js/repositories/projects.js`, `people.js` and `interactions.js`. These are synchronous today; moving to a server means making them async and awaiting them in the views. See DEPLOYMENT.md.
