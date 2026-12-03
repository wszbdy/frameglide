export interface LightThemeSpec {
  id: string;
  code: string;
  name: string;
  source: string;
  bgHook: string;
  bgBody: string;
  bgAlt: string;
  bgOutro: string;
  cardBg: string;
  cardBorder: string;
  ink: string;
  inkMuted: string;
  primary: string;
  secondary: string;
  softTint: string;
  subtitleBg: string;
  subtitleText: string;
  subtitleHighlight: string;
  progressGradient: string;
  radius: number;
  headlineFont: string;
  bodyFont: string;
}

const SANS_STACK = '"Microsoft YaHei", "PingFang SC", Inter, "SF Pro Display", sans-serif';
const SERIF_EDITORIAL = '"Noto Serif SC", "Source Han Serif SC", Georgia, "Songti SC", "Microsoft YaHei", serif';

export const LIGHT_THEMES: Record<string, LightThemeSpec> = {
  L1_claude: {
    id: "L1_claude",
    code: "L1 · CLAUDE PARCHMENT",
    name: "克劳德暖纸刊",
    source: "open-design/claude",
    bgHook: "linear-gradient(145deg, #F5F4ED 0%, #EFECE1 58%, #E8E4D5 100%)",
    bgBody: "#FAF9F5",
    bgAlt: "linear-gradient(155deg, #F2F0E8 0%, #EAE6DA 100%)",
    bgOutro: "linear-gradient(140deg, #F5F4ED 0%, #ECE7D8 100%)",
    cardBg: "#FFFFFF",
    cardBorder: "rgba(20, 20, 19, 0.14)",
    ink: "#141413",
    inkMuted: "#5E5D59",
    primary: "#C96442",
    secondary: "#2F5B4F",
    softTint: "rgba(201, 100, 66, 0.12)",
    subtitleBg: "rgba(20, 20, 19, 0.92)",
    subtitleText: "#FAF9F5",
    subtitleHighlight: "#F29C7E",
    progressGradient: "linear-gradient(90deg, #C96442, #E0825F, #2F5B4F)",
    radius: 24,
    headlineFont: SANS_STACK,
    bodyFont: SANS_STACK,
  },
  L2_editorial: {
    id: "L2_editorial",
    code: "L2 · MONOCLE EDITORIAL",
    name: "周刊象牙黑金",
    source: "open-design/warm-editorial",
    bgHook: "#FAF7F2",
    bgBody: "#FFFFFF",
    bgAlt: "#F3EDE2",
    bgOutro: "#FAF7F2",
    cardBg: "#FFFFFF",
    cardBorder: "rgba(28, 26, 23, 0.18)",
    ink: "#1C1A17",
    inkMuted: "#6A625A",
    primary: "#C0512F",
    secondary: "#2F5B4F",
    softTint: "rgba(47, 91, 79, 0.10)",
    subtitleBg: "#1C1A17",
    subtitleText: "#FAF7F2",
    subtitleHighlight: "#F6B99F",
    progressGradient: "linear-gradient(90deg, #C0512F, #2F5B4F)",
    radius: 12,
    headlineFont: SERIF_EDITORIAL,
    bodyFont: SANS_STACK,
  },
  L3_clay: {
    id: "L3_clay",
    code: "L3 · CLAY SAND & MINT",
    name: "Clay 柔沙翡翠",
    source: "open-design/clay",
    bgHook: "linear-gradient(150deg, #FAF9F7 0%, #EEE9DF 100%)",
    bgBody: "#FAF9F7",
    bgAlt: "#F3EFE7",
    bgOutro: "#FAF9F7",
    cardBg: "#FFFFFF",
    cardBorder: "#DAD4C8",
    ink: "#000000",
    inkMuted: "#57534E",
    primary: "#078A52",
    secondary: "#02492A",
    softTint: "#D9F7E4",
    subtitleBg: "#02492A",
    subtitleText: "#FFFFFF",
    subtitleHighlight: "#84E7A5",
    progressGradient: "linear-gradient(90deg, #078A52, #84E7A5)",
    radius: 26,
    headlineFont: SANS_STACK,
    bodyFont: SANS_STACK,
  },
  L4_stripe: {
    id: "L4_stripe",
    code: "L4 · STRIPE LIGHT",
    name: "Stripe 冰白电紫",
    source: "open-design/stripe",
    bgHook:
      "radial-gradient(circle at 88% 14%, rgba(234,34,97,0.12) 0%, transparent 40%), radial-gradient(circle at 12% 85%, rgba(83,58,253,0.14) 0%, transparent 46%), #FFFFFF",
    bgBody: "#F6F9FC",
    bgAlt: "#F2F4FF",
    bgOutro: "#FFFFFF",
    cardBg: "rgba(255, 255, 255, 0.94)",
    cardBorder: "rgba(83, 58, 253, 0.20)",
    ink: "#061B31",
    inkMuted: "#425466",
    primary: "#533AFD",
    secondary: "#EA2261",
    softTint: "rgba(83, 58, 253, 0.10)",
    subtitleBg: "#061B31",
    subtitleText: "#FFFFFF",
    subtitleHighlight: "#A5B4FC",
    progressGradient: "linear-gradient(90deg, #533AFD, #EA2261)",
    radius: 24,
    headlineFont: SANS_STACK,
    bodyFont: SANS_STACK,
  },
  L5_mintlify: {
    id: "L5_mintlify",
    code: "L5 · MINTLIFY CRISP",
    name: "Mintlify 清透绿",
    source: "open-design/mintlify",
    bgHook: "radial-gradient(circle at 50% 0%, rgba(24,226,153,0.18) 0%, #FFFFFF 55%)",
    bgBody: "#F7FBF9",
    bgAlt: "#FFFFFF",
    bgOutro: "#F7FBF9",
    cardBg: "#FFFFFF",
    cardBorder: "rgba(15, 167, 110, 0.22)",
    ink: "#0D0D0D",
    inkMuted: "#525252",
    primary: "#0FA76E",
    secondary: "#3772CF",
    softTint: "#D4FAE8",
    subtitleBg: "#0D0D0D",
    subtitleText: "#FFFFFF",
    subtitleHighlight: "#18E299",
    progressGradient: "linear-gradient(90deg, #0FA76E, #18E299, #3772CF)",
    radius: 24,
    headlineFont: SANS_STACK,
    bodyFont: SANS_STACK,
  },
  L6_miro: {
    id: "L6_miro",
    code: "L6 · MIRO CANVAS",
    name: "Miro 创意白板",
    source: "open-design/miro",
    bgHook: "#FBFCFF",
    bgBody: "#FFFFFF",
    bgAlt: "#F5F7FF",
    bgOutro: "#FBFCFF",
    cardBg: "#FFFFFF",
    cardBorder: "rgba(91, 118, 254, 0.28)",
    ink: "#1C1C1E",
    inkMuted: "#52525B",
    primary: "#5B76FE",
    secondary: "#00B473",
    softTint: "#FFD8F4",
    subtitleBg: "#1C1C1E",
    subtitleText: "#FFFFFF",
    subtitleHighlight: "#93C5FD",
    progressGradient: "linear-gradient(90deg, #5B76FE, #00B473)",
    radius: 28,
    headlineFont: SANS_STACK,
    bodyFont: SANS_STACK,
  },
  L7_apple: {
    id: "L7_apple",
    code: "L7 · APPLE STUDIO LIGHT",
    name: "苹果极简钛白",
    source: "open-design/apple",
    bgHook: "#FFFFFF",
    bgBody: "#FFFFFF",
    bgAlt: "#F5F5F7",
    bgOutro: "#FFFFFF",
    cardBg: "#F5F5F7",
    cardBorder: "rgba(0, 0, 0, 0.06)",
    ink: "#1D1D1F",
    inkMuted: "#6E6E73",
    primary: "#0071E3",
    secondary: "#1D1D1F",
    softTint: "rgba(0, 113, 227, 0.10)",
    subtitleBg: "rgba(29, 29, 31, 0.92)",
    subtitleText: "#FFFFFF",
    subtitleHighlight: "#5AC8FA",
    progressGradient: "linear-gradient(90deg, #0071E3, #2997FF)",
    radius: 30,
    headlineFont: SANS_STACK,
    bodyFont: SANS_STACK,
  },
  L8_blueprint: {
    id: "L8_blueprint",
    code: "L8 · NOTION × VERCEL",
    name: "建筑网格纸感",
    source: "open-design/notion+vercel",
    bgHook: "#F6F5F4",
    bgBody: "#FFFFFF",
    bgAlt: "#F6F5F4",
    bgOutro: "#FFFFFF",
    cardBg: "#FFFFFF",
    cardBorder: "#111111",
    ink: "#111111",
    inkMuted: "#615D59",
    primary: "#0075DE",
    secondary: "#DE1D8D",
    softTint: "rgba(0, 117, 222, 0.10)",
    subtitleBg: "#111111",
    subtitleText: "#FFFFFF",
    subtitleHighlight: "#FF66B2",
    progressGradient: "linear-gradient(90deg, #0075DE, #DE1D8D)",
    radius: 14,
    headlineFont: SANS_STACK,
    bodyFont: SANS_STACK,
  },
};

export function resolveLightTheme(themeId?: string): LightThemeSpec {
  if (themeId && LIGHT_THEMES[themeId]) {
    return LIGHT_THEMES[themeId];
  }
  return LIGHT_THEMES.L1_claude;
}
