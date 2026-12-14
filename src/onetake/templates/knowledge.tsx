import React from "react";
import { useVideoConfig } from "remotion";
import { slideInStyle } from "../moves";
import { TemplateCommonProps } from "./github";
import {
  HardShadowCard,
  SafeStageFrame,
  SlamStamp,
  easeOutProgress,
  getPaperCraftTokens,
} from "./primitives";

/* ============================================================================
 * #12 · WhiteboardSketchFlow — 白板逐笔手绘推导 (y3_whiteboard)
 * 纯干净白板 + 黑墨线 + 唯一强调橙 #EB701F，按节点依次画出框与箭头，收尾亮黄标出结果。
 * ========================================================================== */
export interface WhiteboardNode {
  title: string;
  subtitle?: string;
  accent?: boolean;
  yellowFill?: boolean;
}

export interface WhiteboardSketchFlowProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  nodes?: WhiteboardNode[];
  bottomCaption?: string;
}

export const WhiteboardSketchFlow: React.FC<WhiteboardSketchFlowProps> = ({
  palette,
  localFrame,
  tag = "12 / 白板手绘推导",
  headline = "一笔一笔画清楚底层原理，不用任何截图也能讲透",
  nodes = [
    { title: "百万行代码库", subtitle: "旧方案逐文件盲读" },
    { title: "知识图谱索引", subtitle: "函数 / 类 / 调用链", accent: true },
    { title: "Token -99%", subtitle: "精准定位秒级出答", yellowFill: true },
  ],
  bottomCaption = "核心思路：先建持久化图谱，再按调用链精准检索，彻底告别盲搜上下文。",
}) => {
  const tokens = getPaperCraftTokens(palette);
  const items = nodes.slice(0, 3);

  return (
    <SafeStageFrame
      tokens={tokens}
      bgOverride="#FBFBFB"
      textureOverride="none"
      tag={tag}
      headline={headline}
      compactHeader
    >
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
        <div
          style={{
            flex: 1,
            background: "#FFFFFF",
            border: `3.5px solid #0A0503`,
            boxShadow: `7px 7px 0 #0A0503`,
            borderRadius: 20,
            padding: "24px 36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg viewBox="0 0 1560 460" style={{ width: "100%", height: "100%", overflow: "visible" }}>
            {items.map((node, idx) => {
              const x = 60 + idx * 540;
              const y = 105;
              const w = 360;
              const h = 230;
              const boxP = easeOutProgress(localFrame, idx * 12, 16);
              const arrowP = easeOutProgress(localFrame, 10 + idx * 12, 12);
              const perimeter = (w + h) * 2 + 40;
              const strokeColor = node.accent ? "#EB701F" : "#0A0503";
              const fillColor = node.yellowFill
                ? "#FEF08A"
                : node.accent
                ? "rgba(235, 112, 31, 0.10)"
                : "#FFFFFF";

              return (
                <g key={idx}>
                  {/* Drawn hand-sketch rounded box */}
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx={26}
                    fill={fillColor}
                    fillOpacity={boxP}
                    stroke={strokeColor}
                    strokeWidth={7}
                    strokeDasharray={perimeter}
                    strokeDashoffset={perimeter * (1 - boxP)}
                    strokeLinecap="round"
                  />
                  <text
                    x={x + w / 2}
                    y={y + 102}
                    textAnchor="middle"
                    fill={node.yellowFill ? "#DC2626" : "#0A0503"}
                    fontSize={44}
                    fontWeight={900}
                    opacity={boxP}
                    fontFamily={tokens.headlineFont}
                  >
                    {node.title}
                  </text>
                  {node.subtitle && (
                    <text
                      x={x + w / 2}
                      y={y + 162}
                      textAnchor="middle"
                      fill="#57534E"
                      fontSize={26}
                      fontWeight={700}
                      opacity={boxP}
                      fontFamily={tokens.bodyFont}
                    >
                      {node.subtitle}
                    </text>
                  )}

                  {/* Hand-drawn curved arrow to next node */}
                  {idx < items.length - 1 && (
                    <g>
                      <path
                        d={`M ${x + w + 24} ${y + h / 2} Q ${x + w + 90} ${y + h / 2 - 38}, ${x + w + 150} ${y + h / 2}`}
                        fill="none"
                        stroke={idx === 0 ? "#EB701F" : "#0A0503"}
                        strokeWidth={7}
                        strokeLinecap="round"
                        strokeDasharray={220}
                        strokeDashoffset={220 * (1 - arrowP)}
                      />
                      <path
                        d={`M ${x + w + 132} ${y + h / 2 - 20} L ${x + w + 156} ${y + h / 2} L ${x + w + 130} ${y + h / 2 + 20}`}
                        fill="none"
                        stroke={idx === 0 ? "#EB701F" : "#0A0503"}
                        strokeWidth={7}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={arrowP > 0.7 ? 1 : 0}
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {bottomCaption && (
          <HardShadowCard tokens={tokens} bg="#FFFDF7" borderWidth={3} shadowOffset={5} radius={14} padding="18px 28px">
            <div style={{ fontSize: 27, fontWeight: 800, color: "#0A0503", textAlign: "center" }}>
              {bottomCaption}
            </div>
          </HardShadowCard>
        )}
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #13 · IntegrationHubMap — 生态中枢手绘连线 (integration-hub-map)
 * 晴空浅蓝点阵纸底，中心亮黄硬影中枢落定，周围 4-6 个白底黑框工具节点同步画线接通。
 * ========================================================================== */
export interface HubSatelliteNode {
  shortCode: string;
  label: string;
  color?: string;
}

export interface IntegrationHubMapProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  centerTitle?: string;
  centerSubtitle?: string;
  satellites?: HubSatelliteNode[];
}

export const IntegrationHubMap: React.FC<IntegrationHubMapProps> = ({
  palette,
  localFrame,
  tag = "13 / 生态中枢连接",
  headline = "一个统一协议，同时打通 5 大开发工具链",
  centerTitle = "MCP HUB",
  centerSubtitle = "标准化协议层",
  satellites = [
    { shortCode: "GH", label: "GitHub 仓库", color: "#2563EB" },
    { shortCode: "IDE", label: "AI 编程助手", color: "#EA580C" },
    { shortCode: "DB", label: "本地知识图谱", color: "#059669" },
    { shortCode: "WEB", label: "Chrome 浏览器", color: "#DC2626" },
    { shortCode: "CLI", label: "终端命令行", color: "#4F46E5" },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const items = satellites.slice(0, 6);
  const centerAnim = slideInStyle(fps, localFrame, 4, 0, 20);
  const lineP = easeOutProgress(localFrame, 14, 24);

  const cx = 860;
  const cy = 340;
  const rx = 560;
  const ry = 230;

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div style={{ flex: 1, position: "relative" }}>
        <svg viewBox="0 0 1720 680" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          {/* Animated connecting spokes */}
          {items.map((sat, idx) => {
            const angle = -Math.PI / 2 + (idx * Math.PI * 2) / items.length;
            const nx = cx + Math.cos(angle) * rx;
            const ny = cy + Math.sin(angle) * ry;
            const color = sat.color || tokens.primary;
            const len = 720;
            return (
              <g key={`line-${idx}`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={nx}
                  y2={ny}
                  stroke={color}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeDasharray={len}
                  strokeDashoffset={len * (1 - lineP)}
                />
              </g>
            );
          })}

          {/* Satellite nodes */}
          {items.map((sat, idx) => {
            const angle = -Math.PI / 2 + (idx * Math.PI * 2) / items.length;
            const nx = cx + Math.cos(angle) * rx;
            const ny = cy + Math.sin(angle) * ry;
            const p = easeOutProgress(localFrame, 10 + idx * 4, 14);
            const color = sat.color || tokens.primary;
            return (
              <g key={`node-${idx}`} opacity={p}>
                <rect x={nx - 124} y={ny - 44} width={254} height={94} rx={16} fill={tokens.hardShadow} />
                <rect
                  x={nx - 130}
                  y={ny - 50}
                  width={254}
                  height={94}
                  rx={16}
                  fill="#FFFFFF"
                  stroke={tokens.ink}
                  strokeWidth={3.5}
                />
                <rect x={nx - 114} y={ny - 30} width={64} height={54} rx={10} fill={color} />
                <text
                  x={nx - 82}
                  y={ny + 5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={22}
                  fontWeight={900}
                  fontFamily={tokens.monoFont}
                >
                  {sat.shortCode}
                </text>
                <text
                  x={nx - 34}
                  y={ny + 6}
                  textAnchor="start"
                  fill={tokens.ink}
                  fontSize={25}
                  fontWeight={900}
                  fontFamily={tokens.bodyFont}
                >
                  {sat.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Center yellow hard-shadow hub */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <div style={centerAnim}>
            <HardShadowCard
              tokens={tokens}
              bg={tokens.stickerBg}
              borderWidth={4.5}
              shadowOffset={9}
              radius={22}
              padding="28px 46px"
              style={{ textAlign: "center", minWidth: 300 }}
            >
              <div style={{ fontFamily: tokens.monoFont, fontSize: 44, fontWeight: 900, color: tokens.ink }}>
                {centerTitle}
              </div>
              <div style={{ fontSize: 23, fontWeight: 800, color: tokens.alertRed, marginTop: 6 }}>
                {centerSubtitle}
              </div>
            </HardShadowCard>
          </div>
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #14 · BezierConvergePipe — 多源曲线汇聚管道 (bezier-source-converge)
 * 浅薄荷青纸底，左侧 4 个输入节点沿平滑彩色贝塞尔曲线向右汇入同一亮黄引擎输出。
 * ========================================================================== */
export interface BezierConvergePipeProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  sources?: string[];
  engineTitle?: string;
  engineSubtitle?: string;
  outputBadge?: string;
}

export const BezierConvergePipe: React.FC<BezierConvergePipeProps> = ({
  palette,
  localFrame,
  tag = "14 / 多源汇聚管道",
  headline = "4 路原始信息自动汇聚，统一产出高质量结果",
  sources = ["源码 AST 语法树", "函数调用关系图", "HTTP 接口路由表", "Git 历史变更记录"],
  engineTitle = "图谱引擎",
  engineSubtitle = "一次查询精准命中",
  outputBadge = "耗时 12ms",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const items = sources.slice(0, 4);
  const pipeColors = ["#2563EB", "#DC2626", "#059669", "#EA580C"];
  const pipeP = easeOutProgress(localFrame, 12, 26);
  const ys = [110, 265, 420, 575];

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div style={{ flex: 1, position: "relative" }}>
        <svg viewBox="0 0 1720 680" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          {items.map((src, idx) => {
            const y = ys[idx] ?? 110 + idx * 150;
            const c = pipeColors[idx % pipeColors.length];
            const nodeP = easeOutProgress(localFrame, idx * 5, 14);
            const len = 900;
            return (
              <g key={idx}>
                <path
                  d={`M 430 ${y} C 760 ${y}, 860 340, 1180 340`}
                  fill="none"
                  stroke={c}
                  strokeWidth={7}
                  strokeLinecap="round"
                  strokeDasharray={len}
                  strokeDashoffset={len * (1 - pipeP)}
                />
                <g opacity={nodeP}>
                  <rect x={36} y={y - 40} width={394} height={88} rx={14} fill={tokens.hardShadow} />
                  <rect
                    x={30}
                    y={y - 46}
                    width={394}
                    height={88}
                    rx={14}
                    fill="#FFFFFF"
                    stroke={tokens.ink}
                    strokeWidth={3.5}
                  />
                  <circle cx={68} cy={y - 2} r={14} fill={c} />
                  <text
                    x={98}
                    y={y + 8}
                    fill={tokens.ink}
                    fontSize={28}
                    fontWeight={900}
                    fontFamily={tokens.bodyFont}
                  >
                    {src}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Right unified engine card */}
        <div
          style={{
            position: "absolute",
            right: 28,
            top: "50%",
            transform: "translateY(-50%)",
            width: 470,
          }}
        >
          <div style={slideInStyle(fps, localFrame, 24, 36, 0)}>
            <HardShadowCard
              tokens={tokens}
              bg={tokens.stickerBg}
              borderWidth={4.5}
              shadowOffset={10}
              radius={22}
              padding="42px 36px"
              style={{ textAlign: "center" }}
            >
              <div style={{ fontSize: 50, fontWeight: 900, color: tokens.ink }}>{engineTitle}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: tokens.inkMuted, marginTop: 12 }}>
                {engineSubtitle}
              </div>
              {outputBadge && (
                <div style={{ marginTop: 22 }}>
                  <SlamStamp
                    localFrame={localFrame}
                    fps={fps}
                    delayFrames={32}
                    text={outputBadge}
                    bg={tokens.alertRed}
                    borderColor={tokens.ink}
                    rotateDeg={-3}
                    fontSize={24}
                  />
                </div>
              )}
            </HardShadowCard>
          </div>
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #15 · Roadmap3DStage — 3D 空间路线图漫游 (basic-3d-scene)
 * 浅雾紫手账纸底，三张粗黑硬影步骤卡错落散布 3D 空间，当前激活站亮黄放大聚焦。
 * ========================================================================== */
export interface RoadmapStation {
  step: string;
  title: string;
  detail: string;
  active?: boolean;
}

export interface Roadmap3DStageProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  stations?: RoadmapStation[];
}

export const Roadmap3DStage: React.FC<Roadmap3DStageProps> = ({
  palette,
  localFrame,
  tag = "15 / 三步演进路线",
  headline = "3D 空间路线图：三步看懂系统全流程",
  stations = [
    { step: "STAGE 01", title: "全库扫描建图", detail: "3 秒解析源码结构，生成轻量本地索引" },
    { step: "STAGE 02", title: "按需精准召回", detail: "AI 提问时只拉取相关调用链，不读无关文件", active: true },
    { step: "STAGE 03", title: "自动验证闭环", detail: "写完代码直接触发检查与测试输出成片" },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const items = stations.slice(0, 3);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          perspective: 1300,
          padding: "0 20px",
        }}
      >
        {items.map((st, idx) => {
          const isAct = st.active ?? idx === 1;
          const anim = slideInStyle(fps, localFrame, idx * 8, 0, 34);
          const rotY = idx === 0 ? 15 : idx === 2 ? -15 : 0;
          const shiftY = idx === 0 ? 24 : idx === 2 ? -18 : 0;

          return (
            <div
              key={idx}
              style={{
                ...anim,
                flex: isAct ? 1.3 : 0.92,
                transform: `${anim.transform} translateY(${shiftY}px) rotateY(${rotY}deg)`,
              }}
            >
              <HardShadowCard
                tokens={tokens}
                bg={isAct ? tokens.stickerBg : "#FFFFFF"}
                borderWidth={isAct ? 4.5 : 3}
                shadowOffset={isAct ? 10 : 6}
                radius={22}
                padding={isAct ? "42px 40px" : "32px 30px"}
                style={{
                  minHeight: isAct ? 460 : 380,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: tokens.monoFont,
                      fontSize: 22,
                      fontWeight: 900,
                      color: isAct ? tokens.alertRed : tokens.primary,
                    }}
                  >
                    {st.step}
                  </span>
                  {isAct && (
                    <span
                      style={{
                        background: tokens.ink,
                        color: tokens.stickerBg,
                        padding: "5px 14px",
                        borderRadius: 999,
                        fontSize: 17,
                        fontWeight: 900,
                      }}
                    >
                      核心环节 ★
                    </span>
                  )}
                </div>

                <div style={{ fontSize: isAct ? 46 : 34, fontWeight: 900, color: tokens.ink, lineHeight: 1.2 }}>
                  {st.title}
                </div>

                <div style={{ fontSize: isAct ? 28 : 23, fontWeight: 700, color: tokens.inkMuted, lineHeight: 1.5 }}>
                  {st.detail}
                </div>
              </HardShadowCard>
            </div>
          );
        })}
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #16 · BlueprintTraceCard — 浅蓝工程图纸 + 描线自绘 (Blueprint)
 * 建筑师浅蓝方格坐标纸 + 深钴蓝精密分层结构一笔一笔自动描线成形 + 朱红核心标注。
 * ========================================================================== */
export interface BlueprintLayerItem {
  name: string;
  spec: string;
  core?: boolean;
}

export interface BlueprintTraceCardProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  figLabel?: string;
  layers?: BlueprintLayerItem[];
}

export const BlueprintTraceCard: React.FC<BlueprintTraceCardProps> = ({
  palette,
  localFrame,
  tag = "16 / 工程图纸拆解",
  headline = "三层立体架构：像看建筑图纸一样拆穿底层设计",
  figLabel = "FIG.04 · ARCHITECTURE BLUEPRINT · SCALE 2:1",
  layers = [
    { name: "顶层 · 交互表现层", spec: "30 套浅色纸感模板 + 安全字幕区" },
    { name: "中层 · 连续相机引擎", spec: "单一空间镜头 + WebGL 径向模糊转场", core: true },
    { name: "底层 · 音频与质检管线", spec: "Edge-TTS 词级对齐 + FFmpeg -14 LUFS + QA 守门" },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const drawP = easeOutProgress(localFrame, 6, 30);
  const items = layers.slice(0, 3);

  return (
    <SafeStageFrame
      tokens={tokens}
      textureOverride="bluegrid"
      bgOverride="#E8F1FC"
      tag={tag}
      headline={headline}
      compactHeader
    >
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 40, alignItems: "center" }}>
        {/* Left: Isometric 3-layer blueprint drawing itself */}
        <HardShadowCard
          tokens={tokens}
          bg="#F5F9FF"
          borderWidth={3.5}
          shadowOffset={8}
          radius={20}
          padding={28}
          style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <div style={{ fontFamily: tokens.monoFont, fontSize: 18, fontWeight: 900, color: "#1E3A8A" }}>
            {figLabel}
          </div>
          <svg viewBox="0 0 540 440" style={{ width: "100%", flex: 1 }}>
            {[0, 1, 2].map((layerIdx) => {
              const offsetY = 54 + layerIdx * 115;
              const isCore = items[layerIdx]?.core ?? layerIdx === 1;
              const perimeter = 980;
              return (
                <g key={layerIdx}>
                  <polygon
                    points={`270,${offsetY} 480,${offsetY + 72} 270,${offsetY + 144} 60,${offsetY + 72}`}
                    fill={isCore ? "#FEF08A" : layerIdx === 0 ? "#FFFFFF" : "#DBEAFE"}
                    fillOpacity={drawP * 0.92}
                    stroke={isCore ? "#DC2626" : "#1E3A8A"}
                    strokeWidth={isCore ? 5 : 3.5}
                    strokeDasharray={perimeter}
                    strokeDashoffset={perimeter * (1 - drawP)}
                    strokeLinejoin="round"
                  />
                  <text
                    x={270}
                    y={offsetY + 80}
                    textAnchor="middle"
                    fill={isCore ? "#DC2626" : "#1E3A8A"}
                    fontSize={24}
                    fontWeight={900}
                    opacity={drawP}
                    fontFamily={tokens.monoFont}
                  >
                    LAYER 0{layerIdx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </HardShadowCard>

        {/* Right: Annotated engineering spec cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {items.map((layer, idx) => {
            const anim = slideInStyle(fps, localFrame, 12 + idx * 8, 36, 0);
            return (
              <div key={idx} style={anim}>
                <HardShadowCard
                  tokens={tokens}
                  bg={layer.core ? tokens.stickerBg : "#FFFFFF"}
                  borderWidth={layer.core ? 4 : 3}
                  shadowOffset={layer.core ? 8 : 6}
                  radius={16}
                  padding="26px 32px"
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: tokens.monoFont,
                        fontSize: 20,
                        fontWeight: 900,
                        color: layer.core ? "#DC2626" : "#1E3A8A",
                      }}
                    >
                      SPEC 0{idx + 1}
                    </span>
                    {layer.core && (
                      <span
                        style={{
                          background: "#DC2626",
                          color: "#FFFFFF",
                          padding: "4px 12px",
                          borderRadius: 6,
                          fontSize: 16,
                          fontWeight: 900,
                        }}
                      >
                        核心引擎
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 900, color: "#0F2442", marginTop: 8 }}>
                    {layer.name}
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 700, color: "#475E7B", marginTop: 8 }}>
                    {layer.spec}
                  </div>
                </HardShadowCard>
              </div>
            );
          })}
        </div>
      </div>
    </SafeStageFrame>
  );
};
