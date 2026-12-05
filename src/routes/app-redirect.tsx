import { createFileRoute } from "@tanstack/react-router";
import OpenApp from "@/pages/OpenApp";
import { pageHead } from "@/lib/pageMeta";

export const Route = createFileRoute("/app-redirect")({
  head: () => pageHead("Open the iOS app - fiftytwoormore", "/app-redirect", "Open fiftytwoormore on your iPhone or download the iOS app from the App Store to keep your weekly connection streak going."),
  component: OpenApp,
});
