import { useEffect } from "react";

const SITE_URL = "https://fiftytwoormore.com";

// Gives each page its own browser title and canonical address, so pages
// don't all share the homepage's.
export function usePageMeta(title: string, path: string) {
  useEffect(() => {
    document.title = title;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = `${SITE_URL}${path}`;
  }, [title, path]);
}
