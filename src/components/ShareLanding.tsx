import type { SharePreview } from "@/data/sharePreview";
import * as styles from "./ShareLanding.css";

const DEFAULT_PREVIEW = {
	title: "쇼빌리티 – 작품 공유 플랫폼",
	description: "졸업작품과 포트폴리오를 한곳에서",
	image: "/og-share.png",
};

const IMAGE_SIZE = { width: 1200, height: 630 };

/** 메신저에서 잘 보이도록 Netlify Image CDN으로 크기와 형식(JPG)을 맞춰요. */
function getImageUrl(image: string) {
	// public 폴더의 이미지는 이미 크기가 맞아서 그대로 사용해요.
	if (image.startsWith("/")) return `${import.meta.env.VITE_SITE_URL}${image}`;

	const params = new URLSearchParams({
		url: image,
		w: String(IMAGE_SIZE.width),
		h: String(IMAGE_SIZE.height),
		fit: "cover",
		fm: "jpg",
	});
	return `${import.meta.env.VITE_SITE_URL}/.netlify/images?${params}`;
}

/** 공유 링크의 미리보기 카드 */
export function shareHead(preview?: SharePreview | null) {
	const { title, description } = preview ?? DEFAULT_PREVIEW;
	const image = preview?.image ?? DEFAULT_PREVIEW.image;

	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: "쇼빌리티" },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:image", content: getImageUrl(image) },
			{ property: "og:image:width", content: String(IMAGE_SIZE.width) },
			{ property: "og:image:height", content: String(IMAGE_SIZE.height) },
			{ name: "twitter:card", content: "summary_large_image" },
		],
	};
}

/**
 * 앱에서 바로 열리지 않았을 때 보이는 안내 페이지
 * @param path 앱에서 열 경로. 웹 주소의 경로와 같아요.
 */
export function ShareLanding({ path }: { path: string }) {
	return (
		<main className={styles.page}>
			<div className={styles.content}>
				<img
					className={styles.logo}
					src="/logo-showbility.png"
					alt="쇼빌리티"
				/>
				<h1 className={styles.title}>
					졸업작품과 포트폴리오를
					<br />
					한곳에서, 쇼빌리티
				</h1>
				<p className={styles.description}>
					공유받은 작품은 쇼빌리티 앱에서 볼 수 있어요
				</p>
				<div className={styles.actions}>
					<a
						className={styles.primaryButton}
						href={`${import.meta.env.VITE_APP_SCHEME}://${path}`}
					>
						앱에서 열기
					</a>
					<a className={styles.secondaryButton} href="/install">
						App Store에서 받기
					</a>
				</div>
			</div>
			<div className={styles.footer}>
				<span aria-hidden className={styles.dot} />
				2026 전국 대학교 졸업작품전
			</div>
		</main>
	);
}
