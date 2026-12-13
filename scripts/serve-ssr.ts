// Launch the Unit 1 Exercise 5 SSR HTTP server (GET /menu -> 200 HTML, others -> 404 JSON).
// Run with: npm run ssr:serve
import { readFileSync } from "node:fs";
import type { AddressInfo } from "node:net";
import type { VendorMenu } from "../src/lib/menu.ts";
import { menuServer } from "../src/server/menu-server.ts";

const file = new URL("../public/data/chez-maman-suzanne.json", import.meta.url);
const menu = JSON.parse(readFileSync(file, "utf8")) as VendorMenu;
const port = Number(process.env.PORT ?? 4174);
const server = menuServer(menu);

server.listen(port, () => {
  const actualPort = (server.address() as AddressInfo).port;
  console.log(`MboaChop SSR server listening at http://localhost:${actualPort}/menu`);
});
