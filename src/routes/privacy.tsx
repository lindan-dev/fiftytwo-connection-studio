import { createFileRoute } from "@tanstack/react-router";
import Privacy from "@/pages/Privacy";
import { pageHead } from "@/lib/pageMeta";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy - fiftytwoormore", "/privacy"),
  component: Privacy,
});
