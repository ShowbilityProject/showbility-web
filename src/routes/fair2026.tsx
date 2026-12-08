import { createFileRoute } from "@tanstack/react-router";
import { ShareLanding, shareHead } from "@/components/ShareLanding";

export const Route = createFileRoute("/fair2026")({
	head: () =>
		shareHead({
			title: "2026 전국 대학교 졸업작품전 | 쇼빌리티",
			description: "전국 대학교의 졸업작품을 쇼빌리티에서 만나보세요",
			image: "/og-fair2026.png",
		}),
	component: () => <ShareLanding path="fair2026" />,
});
