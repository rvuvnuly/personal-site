import { cpSync, mkdirSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const entry of [
  "index.html",
  "about.html",
  "interests.html",
  "plans.html",
  "contact.html",
  "404.html",
  "css",
  "js",
  "assets",
]) {
  cpSync(entry, `dist/${entry}`, { recursive: true });
}
console.log("dist/ ready — upload its contents to htdocs/");
