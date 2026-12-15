export type Post = { title: string; href: string; date: Date };

const decode = (s: string) =>
  s.replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&")
    .trim();

/** RSSの新しい順にlimit件。読めないときはビルドを失敗させ、公開中のページを残す */
export async function latest(feed: string, host: string, limit: number): Promise<Post[]> {
  const res = await fetch(feed, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${feed}: ${res.status}`);
  const posts = [...(await res.text()).matchAll(/<item[\s>][\s\S]*?<\/item>/g)].map(([item]) => {
    const get = (tag: string) => decode(item.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`))?.[1] ?? "");
    return { title: get("title").replace(/^\[スライド\]\s*/, ""), href: get("link"), date: new Date(get("pubDate")) };
  }).filter((p) => p.title && URL.canParse(p.href) && new URL(p.href).protocol === "https:" && new URL(p.href).hostname === host && !isNaN(+p.date));
  if (posts.length === 0) throw new Error(`${feed}: 記事を読み取れませんでした`);
  return posts.sort((a, b) => +b.date - +a.date).slice(0, limit);
}

const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" });
export const isoDate = (d: Date) => fmt.format(d);
export const ymd = (d: Date) => isoDate(d).replaceAll("-", ".");
