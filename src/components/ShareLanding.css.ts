import { style } from "@vanilla-extract/css";
import { colors } from "@/styles/colors.css";

export const page = style({
	display: "flex",
	flexDirection: "column",
	minHeight: "100dvh",
	maxWidth: 480,
	margin: "0 auto",
	padding: "0 24px",
	color: colors.gray900,
	textAlign: "center",
	wordBreak: "keep-all",
});

export const content = style({
	flex: 1,
	display: "flex",
	flexDirection: "column",
	alignItems: "center",
	justifyContent: "center",
});

export const logo = style({ height: 32 });

export const title = style({
	margin: "28px 0 0",
	fontSize: 22,
	lineHeight: "32px",
	fontWeight: 700,
});

export const description = style({
	margin: "10px 0 0",
	fontSize: 15,
	lineHeight: "22px",
	color: colors.gray700,
});

export const actions = style({
	display: "flex",
	flexDirection: "column",
	gap: 10,
	width: "100%",
	marginTop: 32,
});

const button = style({
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	height: 52,
	borderRadius: 10,
	fontSize: 16,
	fontWeight: 600,
	textDecoration: "none",
});

export const primaryButton = style([
	button,
	{ background: colors.gray900, color: colors.white },
]);

export const secondaryButton = style([
	button,
	{
		color: colors.gray900,
		boxShadow: `inset 0 0 0 1px ${colors.gray900}`,
	},
]);

export const footer = style({
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	gap: 8,
	padding: "16px 0 40px",
	fontSize: 13,
	lineHeight: "20px",
	fontWeight: 600,
	color: colors.gray800,
});

export const dot = style({
	width: 8,
	height: 8,
	borderRadius: 4,
	background: colors.primary,
});
