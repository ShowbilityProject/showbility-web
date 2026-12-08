import { createFileRoute, notFound } from "@tanstack/react-router";
import { ShareLanding, shareHead } from "@/components/ShareLanding";
import { fetchPostPreview } from "@/data/sharePreview";

export const Route = createFileRoute("/work/$publicId")({
	loader: ({ params }) => {
		if (!/^[0-9A-Z]{26}$/.test(params.publicId)) throw notFound();
		return fetchPostPreview(params.publicId);
	},
	head: ({ loaderData }) => shareHead(loaderData),
	component: RouteComponent,
});

function RouteComponent() {
	const { publicId } = Route.useParams();

	return <ShareLanding path={`work/${publicId}`} />;
}
