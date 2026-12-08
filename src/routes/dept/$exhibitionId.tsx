import { createFileRoute, notFound } from "@tanstack/react-router";
import { ShareLanding, shareHead } from "@/components/ShareLanding";
import { fetchExhibitionPreview } from "@/data/sharePreview";

export const Route = createFileRoute("/dept/$exhibitionId")({
	loader: ({ params }) => {
		if (!/^\d+$/.test(params.exhibitionId)) throw notFound();
		return fetchExhibitionPreview(params.exhibitionId);
	},
	head: ({ loaderData }) => shareHead(loaderData),
	component: RouteComponent,
});

function RouteComponent() {
	const { exhibitionId } = Route.useParams();

	return <ShareLanding path={`dept/${exhibitionId}`} />;
}
