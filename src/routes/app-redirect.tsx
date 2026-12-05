import { createFileRoute } from "@tanstack/react-router";
import OpenApp from "@/pages/OpenApp";
import { HOME_TITLE, pageHead } from "@/lib/pageMeta";

export const Route = createFileRoute("/app-redirect")({
  head: () => pageHead(HOME_TITLE, "/"),
  component: OpenApp,
});
