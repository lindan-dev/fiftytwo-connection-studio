import { createFileRoute } from "@tanstack/react-router";
import About from "@/pages/About";
import { pageHead } from "@/lib/pageMeta";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About - fiftytwoormore", "/about"),
  component: About,
});
