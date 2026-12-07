// Copies our Autos from biobuzz master into the Auto Match Planning page (src/match/autos), so the
// page has them built in and works on a pit tablet with no internet:
//   node scripts/refresh-match-autos.mjs [out dir, default src/match/autos]
// Copied: TeamCode/autos/l-*.pp and r-*.pp (not drafts/), the partner stand-ins
// (partners/*.pp, to partners/), timing.json (the team's timing facts the preview runs on), and
// source.json: the commit, its date and subject, which the
// page shows so everyone can see how fresh its Autos are. Old .pp files are removed first, so an
// Auto deleted on master leaves the page too. The Pages workflow runs this before each build; the
// committed copy is what tests and a build without biobuzz use.
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const out = process.argv[2] ?? "src/match/autos";
const URL = "https://github.com/Mona-Shores-FTC-Robotics/biobuzz.git";
const DIR = "TeamCode/autos";

const repo = mkdtempSync(join(tmpdir(), "biobuzz-"));
const git = (...args) =>
  execFileSync("git", ["-C", repo, ...args], {
    encoding: "utf8",
    maxBuffer: 1 << 28,
  });
try {
  git("init", "-q", "--bare");
  git(
    "fetch",
    "-q",
    "--depth",
    "1",
    URL,
    "+refs/heads/master:refs/heads/master",
  );
  const files = git("ls-tree", "-r", "--name-only", "master", `${DIR}/`)
    .split("\n")
    .map((p) => p.slice(DIR.length + 1))
    .filter(
      (f) =>
        /^[lr]-[a-z0-9-]+\.pp$/.test(f) ||
        /^partners\/[a-z0-9-]+\.pp$/.test(f) ||
        f === "timing.json",
    );
  if (!files.some((f) => f.endsWith(".pp")))
    throw new Error(`biobuzz master has no Autos in ${DIR}.`);
  mkdirSync(out, { recursive: true });
  for (const f of readdirSync(out)) if (f.endsWith(".pp")) rmSync(join(out, f));
  rmSync(join(out, "partners"), { recursive: true, force: true });
  mkdirSync(join(out, "partners"), { recursive: true });
  for (const f of files)
    writeFileSync(join(out, f), git("show", `master:${DIR}/${f}`));
  const [commit, date, subject] = git(
    "log",
    "-1",
    "--format=%H%n%cI%n%s",
    "master",
  ).split("\n");
  writeFileSync(
    join(out, "source.json"),
    JSON.stringify({ commit, date, subject }, null, 2) + "\n",
  );
  console.log(
    `Copied ${files.length} files from biobuzz master ${commit.slice(0, 7)} (${date}).`,
  );
} finally {
  rmSync(repo, { recursive: true, force: true });
}
