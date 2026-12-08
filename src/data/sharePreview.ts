export interface SharePreview {
	title: string;
	description: string;
	image: string | null;
}

/** 서버가 느리거나 정보가 없으면 null을 반환하고, 공통 미리보기를 사용해요. */
async function fetchPreview(path: string): Promise<SharePreview | null> {
	try {
		const response = await fetch(
			`${import.meta.env.VITE_API_URL}/public/grad/2026/${path}/preview`,
			{ signal: AbortSignal.timeout(3000) },
		);
		if (!response.ok) return null;
		return await response.json();
	} catch {
		return null;
	}
}

export const fetchExhibitionPreview = (id: string) =>
	fetchPreview(`exhibitions/${id}`);

export const fetchPostPreview = (publicId: string) =>
	fetchPreview(`posts/${publicId}`);
