import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { barGrow, countUp, slideInStyle } from "../moves";
import { TemplateCommonProps } from "./github";
import {
  HardShadowCard,
  SafeStageFrame,
  SlamStamp,
  easeOutProgress,
  getPaperCraftTokens,
} from "./primitives";

/* ============================================================================
 * #17 · BeforeAfterSlider — 前后对比拉杆显影 (before-after-slider-scrub)
 * 浅珊瑚粉红旧方案 vs 浅薄荷绿新方案叠放，粗黑拉杆配亮黄手柄一扫直接拉开巨大反差！
 * ========================================================================== */
export interface BeforeAfterSliderProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  beforeLabel?: string;
  beforeValue?: string;
  beforeNote?: string;
  afterLabel?: string;
  afterValue?: string;
  afterNote?: string;
  deltaStamp?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  palette,
  localFrame,
  tag = "17 / 前后实测对比",
  headline = "一拉见高下：接入前后消耗直接差两个量级",
  beforeLabel = "BEFORE · 传统全量盲读",
  beforeValue = "284,000 Tokens",
  beforeNote = "耗时 42 秒 · 频繁超上下文报错",
  afterLabel = "AFTER · 接入知识图谱 MCP",
  afterValue = "2,410 Tokens",
  afterNote = "耗时 1.2 秒 · 精准定位直接命中",
  deltaStamp = "实测省 99.1%",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  // Sweeps 22% -> 84% -> settles cleanly at 56% by frame 44 so both sides stay legible & dead-still!
  const sliderPct = interpolate(localFrame, [0, 22, 42], [18, 86, 54], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          position: "relative",
          borderRadius: 22,
          border: `4px solid ${tokens.ink}`,
          boxShadow: `9px 9px 0 ${tokens.hardShadow}`,
          overflow: "hidden",
        }}
      >
        {/* Right/Full layer: BEFORE (soft coral pink) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#FEE2E2",
            padding: "64px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-end",
            textAlign: "right",
          }}
        >
          <span
            style={{
              background: "#991B1B",
              color: "#FFFFFF",
              padding: "8px 20px",
              borderRadius: 10,
              fontFamily: tokens.monoFont,
              fontSize: 24,
              fontWeight: 900,
            }}
          >
            {beforeLabel}
          </span>
          <div
            style={{
              fontFamily: tokens.monoFont,
              fontSize: 78,
              fontWeight: 900,
              color: "#991B1B",
              marginTop: 22,
            }}
          >
            {beforeValue}
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: "#7F1D1D", marginTop: 14 }}>
            {beforeNote}
          </div>
        </div>

        {/* Left clipped layer: AFTER (soft mint green) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#DCFCE7",
            clipPath: `inset(0 ${(100 - sliderPct).toFixed(2)}% 0 0)`,
            padding: "64px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          <span
            style={{
              background: "#14532D",
              color: "#DCFCE7",
              padding: "8px 20px",
              borderRadius: 10,
              fontFamily: tokens.monoFont,
              fontSize: 24,
              fontWeight: 900,
            }}
          >
            {afterLabel}
          </span>
          <div
            style={{
              fontFamily: tokens.monoFont,
              fontSize: 82,
              fontWeight: 900,
              color: "#052E16",
              marginTop: 22,
            }}
          >
            {afterValue}
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 900,
              color: "#14532D",
              background: tokens.stickerBg,
              border: `2.5px solid ${tokens.ink}`,
              padding: "8px 18px",
              borderRadius: 10,
              marginTop: 18,
            }}
          >
            {afterNote}
          </div>
        </div>

        {/* Vertical thick ink scrub divider + yellow handle */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${sliderPct.toFixed(2)}%`,
            width: 6,
            marginLeft: -3,
            background: tokens.ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 20,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: tokens.stickerBg,
              border: `4px solid ${tokens.ink}`,
              boxShadow: `4px 4px 0 ${tokens.hardShadow}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 900,
              color: tokens.ink,
            }}
          >
            ↔
          </div>
        </div>

        {deltaStamp && (
          <SlamStamp
            localFrame={localFrame}
            fps={fps}
            delayFrames={36}
            text={deltaStamp}
            bg={tokens.alertRed}
            borderColor={tokens.ink}
            rotateDeg={-5}
            fontSize={30}
            style={{ position: "absolute", left: 48, top: 34, zIndex: 25 }}
          />
        )}
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #18 · NytTrendChart — 纽约时报财经曲线 (t3 / frame-data-chart-nyt)
 * 暖新闻纸底先搭诚实坐标轴，朱红曲线自然生长，只在最终拐点亮出 1 处便签红标注释。
 * ========================================================================== */
export interface NytTrendPoint {
  label: string;
  value: number;
}

export interface NytTrendChartProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  subtitle?: string;
  points?: NytTrendPoint[];
  calloutLabel?: string;
  unit?: string;
}

export const NytTrendChart: React.FC<NytTrendChartProps> = ({
  palette,
  localFrame,
  tag = "18 / 趋势曲线",
  headline = "开源项目 Star 增速进入陡峭抛物线",
  subtitle = "近 6 个月社区净增长趋势（单位：k Stars）",
  points = [
    { label: "7月", value: 12 },
    { label: "8月", value: 18 },
    { label: "9月", value: 24 },
    { label: "10月", value: 33 },
    { label: "11月", value: 45 },
    { label: "12月", value: 56.8 },
  ],
  calloutLabel = "单月激增 +11.8k ★",
  unit = "k",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const drawP = easeOutProgress(localFrame, 8, 30);

  const vals = points.map((p) => p.value);
  const maxVal = Math.max(...vals, 1) * 1.15;
  const chartW = 1480;
  const chartH = 440;
  const padL = 90;
  const padR = 70;
  const padT = 50;
  const padB = 64;
  const usableW = chartW - padL - padR;
  const usableH = chartH - padT - padB;

  const coords = points.map((pt, i) => ({
    x: padL + (usableW * i) / Math.max(1, points.length - 1),
    y: padT + usableH * (1 - pt.value / maxVal),
    label: pt.label,
    value: pt.value,
  }));

  const pathD = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");
  const last = coords[coords.length - 1];

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <HardShadowCard
        tokens={tokens}
        bg="#FFFFFF"
        borderWidth={3.5}
        shadowOffset={8}
        radius={20}
        padding="30px 40px"
        style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 25, fontWeight: 700, color: tokens.inkMuted }}>{subtitle}</div>
          <span
            style={{
              background: tokens.stickerBg,
              border: `2px solid ${tokens.ink}`,
              padding: "6px 16px",
              borderRadius: 8,
              fontFamily: tokens.monoFont,
              fontSize: 20,
              fontWeight: 900,
            }}
          >
            EDITORIAL DATA
          </span>
        </div>

        <svg viewBox={`0 0 ${chartW} ${chartH}`} style={{ width: "100%", flex: 1, overflow: "visible" }}>
          {/* Honest horizontal gridlines */}
          {[0, 0.25, 0.5, 0.75, 1].map((r, idx) => {
            const gy = padT + usableH * (1 - r);
            const gv = Math.round(maxVal * r);
            return (
              <g key={idx}>
                <line
                  x1={padL}
                  y1={gy}
                  x2={chartW - padR}
                  y2={gy}
                  stroke={idx === 0 ? tokens.ink : "#E5E7EB"}
                  strokeWidth={idx === 0 ? 3 : 2}
                />
                <text
                  x={padL - 16}
                  y={gy + 8}
                  textAnchor="end"
                  fill={tokens.inkMuted}
                  fontSize={22}
                  fontWeight={700}
                  fontFamily={tokens.monoFont}
                >
                  {gv}
                  {unit}
                </text>
              </g>
            );
          })}

          {/* Animated crimson trend curve */}
          <path
            d={pathD}
            fill="none"
            stroke={tokens.alertRed}
            strokeWidth={7.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={2200}
            strokeDashoffset={2200 * (1 - drawP)}
          />

          {/* X-axis labels & vertices */}
          {coords.map((c, idx) => (
            <g key={idx}>
              <text
                x={c.x}
                y={chartH - 14}
                textAnchor="middle"
                fill={tokens.ink}
                fontSize={24}
                fontWeight={800}
                fontFamily={tokens.bodyFont}
              >
                {c.label}
              </text>
              {idx === coords.length - 1 && drawP > 0.85 && (
                <circle cx={c.x} cy={c.y} r={14} fill={tokens.alertRed} stroke={tokens.ink} strokeWidth={4} />
              )}
            </g>
          ))}
        </svg>

        {last && calloutLabel && (
          <SlamStamp
            localFrame={localFrame}
            fps={fps}
            delayFrames={32}
            text={calloutLabel}
            bg={tokens.stickerBg}
            fg={tokens.alertRed}
            borderColor={tokens.ink}
            rotateDeg={-2}
            fontSize={26}
            style={{ position: "absolute", right: 64, top: 108 }}
          />
        )}
      </HardShadowCard>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #19 · GiantStatBars — 杂志巨数统计卡 (frame-pentagram-stat)
 * 象牙浅纸底 + 超大淡灰水印数字 + 清晰主大数 + 粗黑描边红灰对比柱状图一锤定音。
 * ========================================================================== */
export interface StatBarItem {
  label: string;
  valuePct: number;
  displayValue: string;
  accent?: boolean;
}

export interface GiantStatBarsProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  heroNumber?: number;
  heroSuffix?: string;
  heroCaption?: string;
  bars?: StatBarItem[];
}

export const GiantStatBars: React.FC<GiantStatBarsProps> = ({
  palette,
  localFrame,
  tag = "19 / 震撼巨数",
  headline = "一个数字看懂真实差距",
  heroNumber = 99.1,
  heroSuffix = "%",
  heroCaption = "实测减少的冗余上下文 Token 占比",
  bars = [
    { label: "直接全库 grep", valuePct: 24, displayValue: "24%" },
    { label: "传统向量检索", valuePct: 58, displayValue: "58%" },
    { label: "知识图谱 MCP", valuePct: 99, displayValue: "99.1%", accent: true },
    { label: "手工筛选文件", valuePct: 45, displayValue: "45%" },
  ],
}) => {
  const tokens = getPaperCraftTokens(palette);
  const animatedVal = countUp(localFrame, 0, heroNumber, 4, 30);
  const displayNum = Number.isInteger(heroNumber)
    ? Math.round(animatedVal).toString()
    : animatedVal.toFixed(1);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <HardShadowCard
        tokens={tokens}
        bg="#FFFFFF"
        borderWidth={4}
        shadowOffset={9}
        radius={22}
        padding="42px 56px"
        style={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "0.95fr 1.05fr",
          gap: 48,
          alignItems: "center",
        }}
      >
        {/* Giant background watermark */}
        <div
          style={{
            position: "absolute",
            right: -20,
            top: -50,
            fontSize: 340,
            fontWeight: 900,
            color: tokens.ink,
            opacity: 0.05,
            pointerEvents: "none",
            lineHeight: 1,
          }}
        >
          {Math.round(heroNumber)}
        </div>

        {/* Left Hero Number */}
        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{ fontFamily: tokens.monoFont, fontSize: 162, fontWeight: 900, lineHeight: 1, color: tokens.ink }}>
            {displayNum}
            <span style={{ color: tokens.alertRed }}>{heroSuffix}</span>
          </div>
          <div
            style={{
              marginTop: 22,
              display: "inline-block",
              background: tokens.stickerBg,
              border: `2.5px solid ${tokens.ink}`,
              boxShadow: `4px 4px 0 ${tokens.hardShadow}`,
              borderRadius: 12,
              padding: "12px 22px",
              fontSize: 28,
              fontWeight: 900,
              color: tokens.ink,
            }}
          >
            {heroCaption}
          </div>
        </div>

        {/* Right Vertical Comparison Bars */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            height: "100%",
            display: "flex",
            alignItems: "flex-end",
            gap: 28,
            paddingTop: 40,
            paddingBottom: 14,
            borderBottom: `4px solid ${tokens.ink}`,
          }}
        >
          {bars.slice(0, 4).map((b, idx) => {
            const hPct = barGrow(localFrame, b.valuePct, 10 + idx * 5, 24);
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    fontFamily: tokens.monoFont,
                    fontSize: 26,
                    fontWeight: 900,
                    color: b.accent ? tokens.alertRed : tokens.ink,
                  }}
                >
                  {b.displayValue}
                </div>
                <div
                  style={{
                    width: "100%",
                    height: `${Math.max(8, hPct * 0.72)}%`,
                    background: b.accent ? tokens.alertRed : idx === 1 ? tokens.stickerBg : "#E5E7EB",
                    border: `3px solid ${tokens.ink}`,
                    boxShadow: b.accent ? `5px 5px 0 ${tokens.hardShadow}` : `3px 3px 0 ${tokens.hardShadow}`,
                    borderRadius: "12px 12px 0 0",
                  }}
                />
                <div style={{ fontSize: 22, fontWeight: 800, color: tokens.ink, textAlign: "center" }}>
                  {b.label}
                </div>
              </div>
            );
          })}
        </div>
      </HardShadowCard>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #20 · RetroGaugeMeter — 复古仪表扫针跑分 (gauge-readout-moves)
 * 暖奶油点阵纸 + 复古机械仪表白盘黑框，朱红指针先扫满全弧自检再精准锁定真实跑分。
 * ========================================================================== */
export interface RetroGaugeMeterProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  metricLabel?: string;
  scoreValue?: number;
  scoreUnit?: string;
  /** Target gauge fill ratio 0..1 (e.g. 0.88 for top score / ultra-fast). */
  gaugeRatio?: number;
  verdictBadge?: string;
  subNotes?: string[];
}

export const RetroGaugeMeter: React.FC<RetroGaugeMeterProps> = ({
  palette,
  localFrame,
  tag = "20 / 实测仪表盘",
  headline = "硬核延迟自检：实测响应直接拉满",
  metricLabel = "AVG RESPONSE LATENCY",
  scoreValue = 12.4,
  scoreUnit = "ms",
  gaugeRatio = 0.85,
  verdictBadge = "极速级表现",
  subNotes = ["冷启动首包 18ms", "热缓存查询 12.4ms", "零显存占用"],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const clampedRatio = Math.max(0.05, Math.min(0.98, gaugeRatio));
  const finalDeg = -80 + clampedRatio * 160;
  // Ignition self-test sweep: -80 -> +82 -> locks solidly at finalDeg by frame 38!
  const needleDeg = interpolate(localFrame, [0, 18, 38], [-80, 82, finalDeg], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const readoutNum = countUp(localFrame, 0, scoreValue, 12, 26);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 40, alignItems: "center" }}>
        {/* Left: Retro dial card */}
        <HardShadowCard
          tokens={tokens}
          bg="#FFFFFF"
          borderWidth={4}
          shadowOffset={9}
          radius={22}
          padding="36px 40px"
          style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}
        >
          <div style={{ fontFamily: tokens.monoFont, fontSize: 22, fontWeight: 900, color: tokens.inkMuted }}>
            {metricLabel}
          </div>

          <div style={{ position: "relative", width: 560, height: 300 }}>
            <svg viewBox="0 0 420 225" style={{ width: "100%", height: "100%" }}>
              <path
                d="M 40 200 A 170 170 0 0 1 380 200"
                fill="none"
                stroke="#E7E2D4"
                strokeWidth={34}
                strokeLinecap="round"
              />
              <path
                d="M 40 200 A 170 170 0 0 1 335 72"
                fill="none"
                stroke="#10B981"
                strokeWidth={30}
                strokeLinecap="round"
              />
              <path
                d="M 40 200 A 170 170 0 0 1 380 200"
                fill="none"
                stroke={tokens.ink}
                strokeWidth={4}
                strokeDasharray="6 18"
              />
            </svg>

            {/* Mechanical sweeping needle */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 24,
                width: 14,
                height: 205,
                marginLeft: -7,
                background: tokens.alertRed,
                border: `3px solid ${tokens.ink}`,
                borderRadius: 999,
                transformOrigin: "50% 92%",
                transform: `rotate(${needleDeg.toFixed(1)}deg)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 8,
                width: 44,
                height: 44,
                marginLeft: -22,
                borderRadius: "50%",
                background: tokens.stickerBg,
                border: `4px solid ${tokens.ink}`,
              }}
            />
          </div>

          <div
            style={{
              background: tokens.stickerBg,
              border: `3.5px solid ${tokens.ink}`,
              boxShadow: `5px 5px 0 ${tokens.hardShadow}`,
              borderRadius: 14,
              padding: "12px 34px",
              fontFamily: tokens.monoFont,
              fontSize: 58,
              fontWeight: 900,
              color: tokens.ink,
            }}
          >
            {Number.isInteger(scoreValue) ? Math.round(readoutNum) : readoutNum.toFixed(1)}{" "}
            <span style={{ fontSize: 32, color: tokens.alertRed }}>{scoreUnit}</span>
          </div>
        </HardShadowCard>

        {/* Right: Verdict + sub-metrics */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <SlamStamp
              localFrame={localFrame}
              fps={fps}
              delayFrames={32}
              text={verdictBadge}
              bg={tokens.alertRed}
              borderColor={tokens.ink}
              rotateDeg={-3}
              fontSize={34}
            />
          </div>
          {subNotes.slice(0, 3).map((note, idx) => (
            <div key={idx} style={slideInStyle(fps, localFrame, 16 + idx * 7, 36, 0)}>
              <HardShadowCard tokens={tokens} bg="#FFFFFF" borderWidth={3} shadowOffset={6} radius={16} padding="24px 28px">
                <div style={{ fontSize: 30, fontWeight: 900, color: tokens.ink }}>✓ {note}</div>
              </HardShadowCard>
            </div>
          ))}
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #21 · TimelineTravelTrack — 横向版本时间轴急停 (timeline-travel)
 * 浅蓝纸底沿水平刻度轴加速掠过黑框节点卡，到达最终关键日期急停推近高亮。
 * ========================================================================== */
export interface TimelineMilestone {
  date: string;
  title: string;
  detail: string;
  critical?: boolean;
}

export interface TimelineTravelTrackProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  milestones?: TimelineMilestone[];
}

export const TimelineTravelTrack: React.FC<TimelineTravelTrackProps> = ({
  palette,
  localFrame,
  tag = "21 / 关键时间轴",
  headline = "三个核心时间节点，一步都不能错过",
  milestones = [
    { date: "12 月 04 日", title: "新模型进搜索", detail: "全球订阅用户可在模型菜单手动切换" },
    { date: "12 月 15 日", title: "旧版正式下架", detail: "历史 API 自动迁移至替代版本" },
    { date: "2027.01.01", title: "旧模型价格翻倍", detail: "官方明确建议立即完成升级迁移", critical: true },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const items = milestones.slice(0, 4);
  const trackP = easeOutProgress(localFrame, 0, 28);
  const slideX = interpolate(trackP, [0, 1], [160, 0]);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 34 }}>
        {/* Cards strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${items.length}, 1fr)`,
            gap: 32,
            transform: `translate3d(${slideX.toFixed(1)}px, 0, 0)`,
          }}
        >
          {items.map((m, idx) => {
            const anim = slideInStyle(fps, localFrame, 6 + idx * 8, 28, 16);
            const isCrit = !!m.critical;
            return (
              <div key={idx} style={anim}>
                <HardShadowCard
                  tokens={tokens}
                  bg={isCrit ? tokens.alertRed : idx === items.length - 2 ? tokens.stickerBg : "#FFFFFF"}
                  borderWidth={isCrit ? 4.5 : 3.5}
                  shadowOffset={isCrit ? 9 : 6}
                  radius={18}
                  padding="32px 30px"
                  style={{
                    minHeight: 330,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    color: isCrit ? "#FFFFFF" : tokens.ink,
                  }}
                >
                  <div
                    style={{
                      fontFamily: tokens.monoFont,
                      fontSize: 24,
                      fontWeight: 900,
                      color: isCrit ? "#FEF08A" : tokens.alertRed,
                    }}
                  >
                    {m.date}
                  </div>
                  <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.2 }}>{m.title}</div>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 700,
                      lineHeight: 1.45,
                      color: isCrit ? "#FEE2E2" : tokens.inkMuted,
                    }}
                  >
                    {m.detail}
                  </div>
                </HardShadowCard>
              </div>
            );
          })}
        </div>

        {/* Crisp horizontal ink timeline rail */}
        <div style={{ position: "relative", height: 32, display: "flex", alignItems: "center" }}>
          <div style={{ width: "100%", height: 6, background: tokens.ink, borderRadius: 999 }} />
          {items.map((m, idx) => {
            const leftPct = ((idx + 0.5) / items.length) * 100;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: `${leftPct}%`,
                  marginLeft: -16,
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: m.critical ? tokens.alertRed : tokens.stickerBg,
                  border: `4px solid ${tokens.ink}`,
                }}
              />
            );
          })}
        </div>
      </div>
    </SafeStageFrame>
  );
};
