import { createFileRoute, notFound } from "@tanstack/react-router";
import { ShareLanding, shareHead } from "@/components/ShareLanding";

export const Route = createFileRoute("/dept/$exhibitionId")({
	loader: ({ params }) => {
		if (!/^\d+$/.test(params.exhibitionId)) throw notFound();
	},
	head: shareHead,
	component: RouteComponent,
});

function RouteComponent() {
	const { exhibitionId } = Route.useParams();

	return <ShareLanding path={`dept/${exhibitionId}`} />;
}
