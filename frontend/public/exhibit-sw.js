const CACHE = "kv-exhibit";
const RELEASE = "/exhibit-release";
const WAIT_MS = 6000;
const KEPT = [/^\/exhibit\/[^/]+$/, /^\/exhibit\/[^/]+\/show$/, /^\/exhibit\/film\//, /^\/_next\/(static\/|image$)/, /^\/(landing|monographs|making)\//];
const MATCH = { ignoreVary: true };

function kept(url) {
  return url.origin === self.location.origin && KEPT.some((path) => path.test(url.pathname));
}

async function held(url) {
  const cache = await caches.open(CACHE);
  return cache.match(url.href, MATCH);
}

async function fetched(url, signal) {
  const response = await fetch(url.href, { cache: "no-cache", signal });
  const cache = await caches.open(CACHE);
  if (response.status === 200) await cache.put(url.href, response.clone());
  if (response.status === 404) await cache.delete(url.href, MATCH);
  return response;
}

async function latest(url) {
  const spare = await held(url);
  try {
    const response = await fetched(url, spare ? AbortSignal.timeout(WAIT_MS) : undefined);
    return response.status >= 500 && spare ? spare : response;
  } catch (error) {
    if (spare) return spare;
    throw error;
  }
}

async function ranged(response, range) {
  const asked = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!asked || response.status !== 200) return response;
  const body = await response.blob();
  const start = asked[1] ? Number(asked[1]) : Math.max(0, body.size - Number(asked[2]));
  const end = asked[1] && asked[2] ? Math.min(Number(asked[2]), body.size - 1) : body.size - 1;
  const headers = new Headers(response.headers);
  headers.set("Content-Range", `bytes ${start}-${end}/${body.size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, headers });
}

async function answer(request) {
  const url = new URL(request.url);
  const range = request.headers.get("range");
  if (!range) return latest(url);
  return ranged((await held(url)) ?? (await latest(url)), range);
}

async function keep({ release, urls }) {
  const cache = await caches.open(CACHE);
  const marker = await cache.match(RELEASE);
  const was = marker ? await marker.text() : null;
  const wanted = [...new Set(urls.map((url) => new URL(url, self.location.origin).href))].map((url) => new URL(url)).filter(kept);
  let whole = true;
  for (const url of wanted) {
    if (was === release && (await cache.match(url.href, MATCH))) continue;
    try {
      whole = (await fetched(url)).ok && whole;
    } catch {
      whole = false;
    }
  }
  if (!whole) return;
  if (was !== null && was !== release) {
    const needed = new Set(wanted.map((url) => url.href));
    for (const request of await cache.keys()) if (!needed.has(request.url)) await cache.delete(request);
  }
  await cache.put(RELEASE, new Response(release));
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (event) => {
  if (event.request.method === "GET" && kept(new URL(event.request.url))) event.respondWith(answer(event.request));
});
self.addEventListener("message", (event) => event.waitUntil(keep(event.data)));
