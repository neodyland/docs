import { execSync } from "node:child_process";
import { writeFile, readFile } from "node:fs/promises";

type Entry = {
    license: string;
    name: string;
    versions: string[];
};

type Row = { source: string; name: string; version: string; license: string };
function runFor(dir: string, name: string, link: string, locale: string) {
    let out = `

## ${name} website
${name} website(${link}) ${locale === "ja" ? "は以下のオープンソースソフトウェアを利用しています" : "uses the following open-source"}:
`;
    let raw = null;
    try {
        raw = execSync("pnpm licenses list --prod --json", {
            encoding: "utf8",
            maxBuffer: 1024 * 1024 * 64,
            cwd: dir,
        });
    } catch {
        raw = execSync("bun pm licenses --json --prod --silent", {
            encoding: "utf8",
            maxBuffer: 1024 * 1024 * 64,
            cwd: dir,
        });
    }

    const parsed: Record<string, Entry[]> = JSON.parse(raw);
    const rows: Row[] = [];

    for (const [_, info] of Object.entries(parsed)) {
        for (const pkg of info) {
            rows.push({
                source: "npm",
                name: pkg.name,
                version: pkg.versions.join(","),
                license: pkg.license,
            });
        }
    }

    rows.sort((a, b) => a.name.localeCompare(b.name));

    const header = ["| source | name | version | license |", "| ---- | ---- | ---- | ---- |"];
    const body = rows.map((r) => `| ${r.source} | ${r.name} | ${r.version} | ${r.license} |`);

    out += [...header, ...body].join("\n");
    return out;
}
async function runForAll(locale: string) {
    let out =
        locale === "ja"
            ? `---
title: Neodyland オープンソースライセンス
description: Neodyland はオープンソースソフトウェアを利用しサービスを構築しています。このページではどのサービスでどのオープンソースソフトウェアを利用しているか説明しています。
---

Neodylandはオープンソースを応援しています`
            : `---
title: Neodyland open-source license
description: Neodyland uses open-source software to build products. This page explains what library is used on what product.
---

Neodyland ♥ open-source`;
    for (const [dir, name, link] of JSON.parse(await readFile("./license-paths.json", "utf8"))) {
        out += runFor(dir, name, link, locale);
    }
    await writeFile(`./src/content/docs/${locale}/neodyland/opensource-license.md`, out);
}
const locale = process.argv[2];
if (locale === "ja" || locale === "en") {
    runForAll(locale);
}
