import apiClientPkg from '@hcengineering/api-client';
import trackerMod from '@hcengineering/tracker';
import rankMod from '@hcengineering/rank';

const { connectRest, createRestTxOperations } = apiClientPkg;
const tracker = trackerMod.default;
const rank = rankMod.default;

const baseUrl = process.env.HULY_URL || 'https://huly.boredlabs.co';
const workspace = process.env.HULY_WORKSPACE || 'boredlabs-69ad2c06-c067ae0d07-d4a22e';

const email = process.env.HULY_EMAIL;
const password = process.env.HULY_PASSWORD;

if (!email || !password) {
  console.error('Missing HULY_EMAIL/HULY_PASSWORD');
  process.exit(2);
}

const rest = await connectRest(baseUrl, { email, password, workspace });
const tx = await createRestTxOperations(rest.endpoint, rest.workspace, rest.token, false);

// 1) Read: list the latest 5 issues
{
  const issues = await tx.findAll(tracker.class.Issue, {}, { limit: 5, sort: { modifiedOn: -1 } });
  console.log(`ISSUES_COUNT=${issues.length}`);
  for (const it of issues) {
    const id = it.identifier ?? it._id;
    console.log(`ISSUE ${id} :: ${it.title ?? ''}`);
  }
}

// 2) Create: allocate number/identifier (simple approach)
// NOTE: this is a client-side sequence increment; for heavy concurrency, prefer a server-side allocator if available.
{
  const projectSpace = tracker.project?.DefaultProject;
  if (!projectSpace) throw new Error('Missing tracker.project.DefaultProject');

  const projectDoc = await tx.findOne(tracker.class.Project, { _id: projectSpace });
  if (!projectDoc) throw new Error(`Could not load project doc for ${projectSpace}`);

  const currentSeq = projectDoc.sequence ?? 0;
  const nextNumber = currentSeq + 1;
  const projectKey = projectDoc.identifier ?? 'HULY';

  await tx.updateDoc(tracker.class.Project, projectSpace, projectSpace, { sequence: nextNumber });

  const issueId = await tx.addCollection(
    tracker.class.Issue,
    projectSpace,
    tracker.ids.NoParent,
    tracker.class.Issue,
    'subIssues',
    {
      title: '[TEST] API client create issue',
      description: 'Created by huly-agent-client-cli via @hcengineering/api-client (REST).',
      status: tracker.status.Backlog,
      kind: tracker.taskTypes.Issue,
      priority: 0,
      number: nextNumber,
      identifier: `${projectKey}-${nextNumber}`,
      rank: rank.makeRank(undefined, undefined)
    }
  );

  console.log(`CREATED_ISSUE_ID=${issueId}`);
  console.log(`CREATED_ISSUE_IDENTIFIER=${projectKey}-${nextNumber}`);
}
