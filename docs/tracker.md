# Tracker: reading + creating issues

This project focuses on the **Tracker** domain (issues/tickets).

## Read issues

With `TxOperations` (REST) you can list issues:

```js
const issues = await tx.findAll(tracker.class.Issue, {}, {
  limit: 5,
  sort: { modifiedOn: -1 }
});
```

Fields of interest usually include:

- `identifier` (e.g. `HULY-6`)
- `number` (e.g. `6`)
- `title`
- `status` (e.g. `tracker:status:Backlog`)
- `space` (project space, e.g. `tracker:project:DefaultProject`)

## Create issues: the “AttachedDoc” gotcha

`tracker.class.Issue` inherits from `Task`, which inherits from `AttachedDoc`.

That means you **cannot** use `createDoc(...)` for Issues.

Instead you create them as an attached document in the collection.

In our setup, top-level issues are attached under:

- `tracker.ids.NoParent`
- collection name: `subIssues`

So creation uses:

```js
const issueId = await tx.addCollection(
  tracker.class.Issue,
  projectSpace,
  tracker.ids.NoParent,
  tracker.class.Issue,
  'subIssues',
  { ...attributes }
);
```

## Identifier/number/rank

For “real” issues, you want the same shape the UI creates:

- `number` (monotonic per project)
- `identifier` (e.g. `HULY-7`)
- `rank` (LexoRank string)

### Rank

We use `@hcengineering/rank`:

```js
import rank from '@hcengineering/rank';
const nextRank = rank.makeRank(undefined, undefined);
```

### Number/identifier allocation (simple approach)

The CLI currently uses a **client-side allocator**:

1. Load the project doc (`tracker.class.Project`) to read `sequence` and `identifier`.
2. Increment `sequence`.
3. Persist new `sequence`.
4. Create the issue with explicit `number`, `identifier`, `rank`.

This works for single-agent / low-concurrency usage.

### Concurrency warning

If multiple agents create issues at the same time, a client-side sequence increment can race.

For production multi-agent concurrency you want *one* of:

- a server-side sequence allocator (preferred)
- a small “sequence service” wrapper (single writer)
- optimistic concurrency / retry loop (if Huly supports it)

If you tell us how you want to handle concurrency, we can implement the appropriate allocator.

## Minimal fields used by the CLI

The CLI sets:

- `title`
- `description` (string)
- `status: tracker.status.Backlog`
- `kind: tracker.taskTypes.Issue`
- `priority: 0` (no priority)
- `number`, `identifier`, `rank`

You can also add:

- `assignee`
- `component`
- `dueDate`
- labels / attachments / relations

Those are not implemented yet.
