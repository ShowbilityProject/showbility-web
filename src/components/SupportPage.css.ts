import { style } from "@vanilla-extract/css";
import { colors } from "@/styles/colors.css";

export const page = style({
	maxWidth: 560,
	margin: "0 auto",
	padding: "48px 24px 64px",
	color: colors.gray900,
	wordBreak: "keep-all",
});

export const logo = style({ height: 28 });

export const title = style({
	margin: "28px 0 0",
	fontSize: 24,
	lineHeight: "34px",
	fontWeight: 700,
});

export const lead = style({
	margin: "8px 0 0",
	fontSize: 15,
	lineHeight: "24px",
	color: colors.gray700,
});

export const contact = style({
	display: "flex",
	flexDirection: "column",
	gap: 4,
	marginTop: 24,
	padding: "20px",
	borderRadius: 12,
	background: colors.gray200,
});

export const contactLabel = style({
	fontSize: 13,
	lineHeight: "20px",
	color: colors.gray700,
});

export const contactEmail = style({
	fontSize: 17,
	lineHeight: "26px",
	fontWeight: 700,
	color: colors.gray900,
	textDecoration: "none",
});

export const sectionTitle = style({
	margin: "40px 0 0",
	fontSize: 18,
	lineHeight: "26px",
	fontWeight: 700,
});

export const faq = style({
	margin: "12px 0 0",
	padding: 0,
	listStyle: "none",
});

export const faqItem = style({
	padding: "16px 0",
	borderBottom: `1px solid ${colors.gray300}`,
});

export const question = style({
	display: "flex",
	alignItems: "center",
	justifyContent: "space-between",
	gap: 12,
	fontSize: 15,
	lineHeight: "24px",
	fontWeight: 600,
	cursor: "pointer",
	listStyle: "none",
	selectors: {
		"&::-webkit-details-marker": { display: "none" },
		// 오른쪽 화살표: 접혀 있으면 아래, 펼치면 위를 가리켜요.
		"&::after": {
			content: '""',
			flexShrink: 0,
			width: 8,
			height: 8,
			marginTop: -4,
			borderRight: `2px solid ${colors.gray600}`,
			borderBottom: `2px solid ${colors.gray600}`,
			transform: "rotate(45deg)",
			transition: "transform 0.2s",
		},
		"details[open] > &::after": {
			marginTop: 4,
			transform: "rotate(-135deg)",
		},
	},
});

export const answer = style({
	margin: "8px 0 0",
	fontSize: 15,
	lineHeight: "24px",
	color: colors.gray700,
});

export const footer = style({
	marginTop: 40,
	fontSize: 13,
	lineHeight: "20px",
	color: colors.gray600,
});
