/* 暗記カード — オフライン用 Service Worker
   方針：キャッシュ優先で即起動し、更新は裏で取得して次回以降に反映する。
   アプリを更新したら、下の VERSION の数字を必ず1つ上げること。 */
const VERSION = "17";
const CACHE = "memocard-v" + VERSION;

const ASSETS = [
  "./",
  "./index.html",
  "./sprites.js",
  "./parts.js",
  "./fungi.js",
  "./guide.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      // 1つでも失敗すると全部入らないので個別に入れる
      .then(c => Promise.all(ASSETS.map(u => c.add(u).catch(() => null))))
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;

  e.respondWith(
    caches.match(req).then(hit => {
      // 裏で最新を取りに行き、次回の起動に備える（表示は待たせない）
      const net = fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => null);

      if (hit) return hit;
      return net.then(res => {
        if (res) return res;
        // オフラインで未キャッシュのページを開いたとき
        if (req.mode === "navigate") return caches.match("./index.html");
        return new Response("", { status: 504, statusText: "offline" });
      });
    })
  );
});

// 更新ボタンが押されたときだけ新バージョンに切り替える（勝手に再読み込みしない）
self.addEventListener("message", e => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
