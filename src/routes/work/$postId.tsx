import { createFileRoute, notFound } from "@tanstack/react-router";
import { ShareLanding, shareHead } from "@/components/ShareLanding";

export const Route = createFileRoute("/work/$postId")({
	loader: ({ params }) => {
		if (!/^\d+$/.test(params.postId)) throw notFound();
	},
	head: shareHead,
	component: RouteComponent,
});

function RouteComponent() {
	const { postId } = Route.useParams();

	return <ShareLanding path={`work/${postId}`} />;
}
