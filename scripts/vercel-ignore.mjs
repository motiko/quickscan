// Vercel "Ignored Build Step" (vercel.json `ignoreCommand`): exit 0 skips the deployment, exit 1 builds it.
// Builds production and branches with an open pull request; skips pushes to any other branch,
// so a branch pushed commit by commit does not leave a stored preview deployment per commit.
const env = process.env;
const build = (why) => { console.log(`Building: ${why}.`); process.exit(1); };
const skip = (why) => { console.log(`Skipping: ${why}.`); process.exit(0); };

if (env.VERCEL_ENV === "production") build("production deployment");
if (env.VERCEL_GIT_PULL_REQUEST_ID) build(`pull request #${env.VERCEL_GIT_PULL_REQUEST_ID}`);

const owner = env.VERCEL_GIT_REPO_OWNER;
const repo = env.VERCEL_GIT_REPO_SLUG;
const ref = env.VERCEL_GIT_COMMIT_REF;
if (!owner || !repo || !ref) build("not a Git deployment");

// Vercel leaves VERCEL_GIT_PULL_REQUEST_ID empty when the push came before the PR was opened
// (e.g. `git push` then `gh pr create`), so ask GitHub, and once more after a short wait.
// This works without a token only for public repos; for a private one GitHub answers 404 and the
// PR id above is all there is, so open the PR first or push again after opening it.
// On any other API trouble, build rather than skip.
const url = `https://api.github.com/repos/${owner}/${repo}/pulls?state=open&head=${encodeURIComponent(`${owner}:${ref}`)}`;
for (let attempt = 0; attempt < 2; attempt++) {
  if (attempt) await new Promise((resolve) => setTimeout(resolve, 30_000));
  let prs;
  try {
    const res = await fetch(url, { headers: { accept: "application/vnd.github+json", "user-agent": "vercel-ignore-build-step" } });
    if (res.status === 404) skip(`branch ${ref} has no pull request id, and the repo is private, so GitHub cannot be asked`);
    if (!res.ok) build(`GitHub API answered ${res.status}, building to be safe`);
    prs = await res.json();
  } catch (err) {
    build(`GitHub API error (${err.message}), building to be safe`);
  }
  if (prs.length) build(`open pull request #${prs[0].number}`);
}
skip(`branch ${ref} has no open pull request`);
