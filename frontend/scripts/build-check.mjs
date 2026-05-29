import { access, readFile } from "node:fs/promises";

await access(new URL("../app/page.js", import.meta.url));
await access(new URL("../app/layout.js", import.meta.url));
const page = await readFile(new URL("../app/page.js", import.meta.url), "utf8");
if (!page.includes("백엔드 상태 확인")) {
  throw new Error("Backend health link is missing from the frontend page.");
}
console.log("Frontend build check passed.");
