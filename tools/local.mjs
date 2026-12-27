import { existsSync } from "node:fs";
export async function local(page) {
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== "https://preview.test") return route.abort();
    const file =
      "." + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "");
    return existsSync(file)
      ? route.fulfill({ path: file })
      : route.fulfill({ path: "404.html", status: 404 });
  });
}
