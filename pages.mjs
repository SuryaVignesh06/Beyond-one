import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve, relative, sep } from "node:path";

const stage = resolve("build/pages");
rmSync(stage, { recursive: true, force: true });
mkdirSync(stage, { recursive: true });

for (const file of ["src", "public", "package.json", "tsconfig.json", "next.config.ts"]) {
  cpSync(file, resolve(stage, file), {
    recursive: true,
    filter: (path) =>
      !["src/app/api", "src/app/work/[slug]"].includes(
        relative(".", path).split(sep).join("/"),
      ),
  });
}

const result = spawnSync(
  process.execPath,
  [resolve("node_modules/next/dist/bin/next"), "build"],
  {
    cwd: stage,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_BASE_PATH: "/Beyond-one",
      SITE_URL: "https://suryavignesh06.github.io/Beyond-one",
    },
  },
);

if (result.status !== 0) process.exit(result.status ?? 1);
writeFileSync(resolve(stage, "out/.nojekyll"), "");
