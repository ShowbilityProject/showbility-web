import * as styles from "./ShareLanding.css";

const SITE_URL = "https://showbility.art";
const SHARE_TITLE = "쇼빌리티 – 작품 공유 플랫폼";
const SHARE_DESCRIPTION = "졸업작품과 포트폴리오를 한곳에서";

/** 모든 공유 링크가 같은 미리보기 카드를 사용해요. */
export const shareHead = () => ({
	meta: [
		{ title: SHARE_TITLE },
		{ name: "description", content: SHARE_DESCRIPTION },
		{ property: "og:type", content: "website" },
		{ property: "og:site_name", content: "쇼빌리티" },
		{ property: "og:title", content: SHARE_TITLE },
		{ property: "og:description", content: SHARE_DESCRIPTION },
		{ property: "og:image", content: `${SITE_URL}/og-share.png` },
		{ property: "og:image:width", content: "1200" },
		{ property: "og:image:height", content: "630" },
		{ name: "twitter:card", content: "summary_large_image" },
	],
});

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
