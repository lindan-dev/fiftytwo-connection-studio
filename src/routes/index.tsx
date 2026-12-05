import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { HOME_TITLE, pageHead } from "@/lib/pageMeta";

export const Route = createFileRoute("/")({
  head: () => pageHead(HOME_TITLE, "/"),
  component: Index,
});
