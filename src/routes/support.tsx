import { createFileRoute } from "@tanstack/react-router";
import * as styles from "@/components/SupportPage.css";

const SUPPORT_EMAIL = "showbility.official@gmail.com";

const FAQ = [
	{
		question: "어떻게 로그인하나요?",
		answer:
			"카카오 또는 Apple 계정으로 로그인할 수 있어요. 처음 로그인하면 간단한 가입 절차가 이어져요.",
	},
	{
		question: "작품은 어떻게 올리나요?",
		answer:
			"홈 화면 오른쪽 아래의 ‘+ 내 작품 올리기’ 버튼을 눌러 사진과 설명을 올릴 수 있어요.",
	},
	{
		question: "졸업작품은 어떻게 등록하나요?",
		answer:
			"‘+ 내 작품 올리기’를 누른 뒤 ‘2026 졸업작품전 참여하기’에서 대학교와 학과를 선택해 등록할 수 있어요.",
	},
	{
		question: "탈퇴는 어떻게 하나요?",
		answer:
			"마이페이지 오른쪽 위의 설정에서 ‘탈퇴하기’를 누르면 돼요. 탈퇴하면 올린 작품도 모두 삭제돼요.",
	},
	{
		question: "부적절한 작품이나 사용자를 신고하고 싶어요.",
		answer: `작품 주소나 사용자 이름을 적어 ${SUPPORT_EMAIL}로 보내 주세요. 확인 후 조치할게요.`,
	},
];

export const Route = createFileRoute("/support")({
	head: () => ({
		meta: [
			{ title: "고객 지원 | 쇼빌리티" },
			{
				name: "description",
				content: "쇼빌리티 이용 중 궁금한 점이나 문제가 있으면 문의해 주세요.",
			},
		],
	}),
	component: SupportPage,
});

function SupportPage() {
	return (
		<main className={styles.page}>
			<img className={styles.logo} src="/logo-showbility.png" alt="쇼빌리티" />
			<h1 className={styles.title}>고객 지원</h1>
			<p className={styles.lead}>
				쇼빌리티 이용 중 궁금한 점이나 문제가 있으면 언제든 문의해 주세요.
			</p>

			<div className={styles.contact}>
				<span className={styles.contactLabel}>이메일 문의</span>
				<a className={styles.contactEmail} href={`mailto:${SUPPORT_EMAIL}`}>
					{SUPPORT_EMAIL}
				</a>
			</div>

			<h2 className={styles.sectionTitle}>자주 묻는 질문</h2>
			<ul className={styles.faq}>
				{FAQ.map((item) => (
					<li key={item.question} className={styles.faqItem}>
						<details>
							<summary className={styles.question}>{item.question}</summary>
							<p className={styles.answer}>{item.answer}</p>
						</details>
					</li>
				))}
			</ul>

			<p className={styles.footer}>© 쇼빌리티</p>
		</main>
	);
}
