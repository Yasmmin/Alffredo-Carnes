import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

test("renders production html with root div and title", async () => {
  const html = await readFile(path.join(root, "dist", "index.html"), "utf8");

  assert.match(html, /<div id="root"><\/div>/);
  assert.match(html, /ALFFREDO Carnes/);
  assert.match(html, /<script type="module"/);
});
