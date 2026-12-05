import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { HOME_TITLE, pageHead } from "@/lib/pageMeta";

export const Route = createFileRoute("/")({
  head: () => pageHead(HOME_TITLE, "/", "fiftytwoormore is the iOS app that helps couples keep their connection alive, one week at a time. Log once a week. No details. Just awareness."),
  component: Index,
});
