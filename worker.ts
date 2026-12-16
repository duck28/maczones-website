interface AssetsBinding {
  fetch: (request: Request) => Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
}

const CANONICAL_HOST = "zonesmith.rollando.dev";
const LEGACY_HOST = "maczones.rollando.dev";

const ROUTE_TO_MD: Record<string, string> = {
  "/": "/md/index.md",
  "/index": "/md/index.md",
  "/index.md": "/md/index.md",
};

function parseQ(params: string[]): number {
  for (const param of params) {
    const [k, v] = param.split("=").map((s) => s.trim().toLowerCase());
    if (k === "q") {
      const parsed = Number.parseFloat(v ?? "");
      return Number.isFinite(parsed) ? parsed : 0;
    }
  }
  return 1;
}

function wantsMarkdown(request: Request): boolean {
  const accept = request.headers.get("accept");
  if (!accept) return false;

  let mdQ = -1;
  let htmlQ = -1;

  for (const part of accept.split(",")) {
    const [rawType, ...params] = part.trim().split(";");
    const mime = rawType?.trim().toLowerCase();
    if (!mime) continue;
    const q = parseQ(params);
    if (mime === "text/markdown" || mime === "text/x-markdown") {
      mdQ = Math.max(mdQ, q);
    } else if (mime === "text/html" || mime === "application/xhtml+xml") {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return mdQ > 0 && mdQ >= htmlQ;
}

function withDiscoveryHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  const existingVary = headers.get("vary");
  if (!existingVary) {
    headers.set("vary", "Accept");
  } else if (
    !existingVary
      .split(",")
      .map((v) => v.trim().toLowerCase())
      .includes("accept")
  ) {
    headers.set("vary", `${existingVary}, Accept`);
  }
  headers.append("link", '</llms.txt>; rel="describedby"');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // The app was called MacZones; send visitors of the old domain to the new one.
    if (url.hostname === LEGACY_HOST) {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    if (request.method === "GET" || request.method === "HEAD") {
      const normalized = url.pathname === "/" ? "/" : url.pathname.replace(/\/+$/, "");
      if (wantsMarkdown(request) || normalized.endsWith(".md")) {
        const mdAsset = ROUTE_TO_MD[normalized];
        if (mdAsset) {
          const assetUrl = new URL(mdAsset, url.origin);
          const assetRes = await env.ASSETS.fetch(
            new Request(assetUrl.toString(), { method: request.method }),
          );
          if (assetRes.ok) {
            const headers = new Headers(assetRes.headers);
            headers.set("content-type", "text/markdown; charset=utf-8");
            headers.set("vary", "Accept");
            headers.set("cache-control", "public, max-age=3600");
            headers.append("link", '</llms.txt>; rel="describedby"');
            return new Response(request.method === "HEAD" ? null : assetRes.body, {
              status: 200,
              headers,
            });
          }
        }
      }
    }

    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") ?? "";
    if (response.status === 200 && contentType.includes("text/html")) {
      return withDiscoveryHeaders(response);
    }
    return response;
  },
};
