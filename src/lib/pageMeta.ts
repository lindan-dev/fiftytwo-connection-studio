export const SITE_URL = "https://fiftytwoormore.com";

export const HOME_TITLE = "fiftytwoormore - the 52-week intimacy streak app for couples";

// Head tags that differ per page: title (also for sharing cards) and the
// canonical address. Routes pass the result to their head() so the tags are
// already in the HTML the server sends.
export function pageHead(title: string, path: string) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { property: "og:title", content: title },
      { name: "twitter:title", content: title },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
