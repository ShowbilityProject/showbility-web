import { createFileRoute } from "@tanstack/react-router";
import { ShareLanding, shareHead } from "@/components/ShareLanding";

export const Route = createFileRoute("/fair2026")({
	head: () => shareHead(),
	component: () => <ShareLanding path="fair2026" />,
});
