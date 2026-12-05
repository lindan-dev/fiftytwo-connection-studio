import { createFileRoute } from "@tanstack/react-router";
import Privacy from "@/pages/Privacy";
import { pageHead } from "@/lib/pageMeta";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy - fiftytwoormore", "/privacy", "Read how fiftytwoormore handles your personal information and protects your privacy when you use the app and website."),
  component: Privacy,
});
