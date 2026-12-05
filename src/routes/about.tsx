import { createFileRoute } from "@tanstack/react-router";
import About from "@/pages/About";
import { pageHead } from "@/lib/pageMeta";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About - fiftytwoormore", "/about", "Meet Daniel and Lina, the founders of fiftytwoormore, and read the story behind their weekly intimacy streak app for couples."),
  component: About,
});
