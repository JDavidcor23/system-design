import React from 'react';
import { STEPS, NODES, NODE_STEP, COLORS, Step } from './HttpJourney.constants';

const NW = 56;   // node width
const NH = 44;   // node height
const NY = 33;   // node top y
const MID_Y = NY + NH / 2; // 55

const cxOf = (node: typeof NODES[0]) => node.x + 30;
const lxOf = (node: typeof NODES[0]) => cxOf(node) - NW / 2;
const rxOf = (node: typeof NODES[0]) => lxOf(node) + NW;

interface DiagramSVGProps {
  step: number;
  tick: number;
}

export const DiagramSVG: React.FC<DiagramSVGProps> = ({ step, tick }) => {
  const currentStep = STEPS[step];

  const isActive = (id: string) => NODE_STEP[id as keyof typeof NODE_STEP] === step;
  const isDone   = (id: string) => NODE_STEP[id as keyof typeof NODE_STEP] < step;

  // Pre-compute line segments between consecutive nodes
  const lineSegs = NODES.slice(0, -1).map((n, i) => ({
    x1: rxOf(n),
    x2: lxOf(NODES[i + 1]),
    minStep: i + 1,
  }));

  // Packet animation range: from tcp left edge through wire right edge
  const PKT_START = lxOf(NODES[2]);      // 252
  const PKT_RANGE = rxOf(NODES[3]) - PKT_START; // ~146px

  return (
    <svg viewBox="0 0 640 112" width="100%" className="diagram-svg">
      <defs>
        <filter id="nglow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <marker id="arr" viewBox="0 0 10 10" refX={7} refY={5}
          markerWidth={4} markerHeight={4} orient="auto">
          <path d="M1 2L7 5L1 8" fill="none" stroke="context-stroke"
            strokeWidth={2} strokeLinecap="round"/>
        </marker>
      </defs>

      {/* Connection lines */}
      {lineSegs.map((seg, i) => {
        const active = step >= seg.minStep;
        return (
          <line key={i}
            x1={seg.x1} y1={MID_Y} x2={seg.x2} y2={MID_Y}
            stroke={active ? COLORS.GREEN : COLORS.GREEN_DARK}
            strokeWidth={active ? 1.5 : 1}
            strokeDasharray={active ? undefined : "3 3"}
            markerEnd="url(#arr)"
            className="diagram-line"
          />
        );
      })}

      {/* Packet animation (steps 2 & 3) */}
      {(step === 2 || step === 3) && [0, 1, 2].map(i => {
        const offset = ((tick * 2.8) + i * (PKT_RANGE / 3)) % PKT_RANGE;
        const px = PKT_START + offset;
        return (
          <g key={`p${i}`}>
            <rect x={px - 10} y={MID_Y - 7} width={20} height={14} rx={1}
              fill={COLORS.GREEN_GLOW} stroke={COLORS.GREEN} strokeWidth={0.8}/>
            <text x={px} y={MID_Y + 4} textAnchor="middle" fontSize={7}
              fill={COLORS.GREEN} fontWeight={700} fontFamily="monospace">P{i + 1}</text>
          </g>
        );
      })}

      {/* Nodes */}
      {NODES.map((node, idx) => {
        const active = isActive(node.id);
        const done   = isDone(node.id);
        const cx = cxOf(node);
        const lx = lxOf(node);

        // Node index badge (top-left corner)
        const badgeLabel = `0${idx + 1}`;

        return (
          <g key={node.id}>
            {/* Outer glow halo */}
            {active && (
              <rect x={lx - 5} y={NY - 5} width={NW + 10} height={NH + 10} rx={3}
                fill="rgba(0,255,65,0.05)" stroke={COLORS.GREEN}
                strokeWidth={0.6} opacity={0.6}/>
            )}

            {/* Node body */}
            <rect x={lx} y={NY} width={NW} height={NH} rx={2}
              fill={active ? COLORS.GREEN : done ? COLORS.GREEN_BG : COLORS.BOTTLE_GREEN}
              stroke={active ? COLORS.GREEN : done ? COLORS.GREEN_DIM : COLORS.GREEN_DARK}
              strokeWidth={active ? 1.5 : 1}
              filter={active ? "url(#nglow)" : undefined}
              className="diagram-node-rect"
            />

            {/* Top-left index badge */}
            <text x={lx + 4} y={NY + 9} fontSize={6}
              fill={active ? COLORS.TEXT_DIM : done ? COLORS.GREEN_DIM : COLORS.GREEN_DARK}
              fontFamily="monospace" fontWeight={600}
              className="diagram-node-badge">
              {badgeLabel}
            </text>

            {/* Main label */}
            <text x={cx} y={active || done ? MID_Y - 1 : MID_Y + 5}
              textAnchor="middle"
              fontSize={active ? 10 : 9}
              fontWeight={active ? 800 : 500}
              fontFamily="'JetBrains Mono', monospace"
              fill={active ? COLORS.TEXT_DARK : done ? COLORS.GREEN_DIM : "#2a3a2a"}
              className="diagram-node-label"
              style={{ transition: "all 0.35s" }}>
              {node.label}
            </text>

            {/* Status sub-label */}
            {(active || done) && (
              <text x={cx} y={MID_Y + 12}
                textAnchor="middle" fontSize={7}
                fontFamily="monospace" letterSpacing="0.5"
                fill={active ? COLORS.BLACK_FADE : COLORS.GREEN_DIM}
                className="diagram-node-status">
                {active ? "ACTIVE" : "DONE"}
              </text>
            )}
          </g>
        );
      })}

      {/* Bottom status bar */}
      <text x={320} y={107} textAnchor="middle" fontSize={8}
        fill={COLORS.TEXT_MUTED} fontFamily="'JetBrains Mono', monospace"
        letterSpacing="1">
        {`[ STEP_${step + 1} / ${STEPS.length} ] ${currentStep.sublabel.toUpperCase()}`}
      </text>
    </svg>
  );
};

interface CodeBlockProps {
  code: string;
  color: string;
  bg: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, color, bg }) => {
  const codeStyle = {
    '--code-bg': bg,
    '--code-border': color,
  } as React.CSSProperties;

  return (
    <pre className="journey-code-block" style={codeStyle}>
      {code}
    </pre>
  );
};

interface PacketVizProps {
  packets: Array<{ num: number; content: string }>;
  reorder?: boolean;
  color: string;
  bg: string;
}

export const PacketViz: React.FC<PacketVizProps> = ({ packets, reorder, color, bg }) => {
  const displayPackets = reorder ? [...packets].sort((a, b) => a.num - b.num) : packets;
  
  const containerStyle = {
    '--packet-bg': bg,
    '--packet-border': color,
  } as React.CSSProperties;

  return (
    <div className="journey-packets">
      {reorder && (
        <div className="journey-packets-label">
          Arrived out of order — OS sorts by packet number:
        </div>
      )}
      {displayPackets.map((packet) => (
        <div 
          key={packet.num} 
          className="journey-packet" 
          style={containerStyle}
        >
          <div className="journey-packet-num" style={{ background: color } as React.CSSProperties}>
            P{packet.num}
          </div>
          <code>{packet.content}</code>
        </div>
      ))}
    </div>
  );
};

interface BinaryVizProps {
  color: string;
  bg: string;
}

export const BinaryViz: React.FC<BinaryVizProps> = ({ color, bg }) => {
  const bytes = "01010000 01001111 01010011 01010100 00100000 00101111 01100001 01110000 01101001 00001010 01001000 01101111 01110011 01110100 00111010 00100000".split(" ");
  
  const binaryStyle = {
    '--binary-bg': bg,
    '--binary-border': color,
  } as React.CSSProperties;

  return (
    <div className="journey-binary" style={binaryStyle}>
      <div className="journey-binary-label">Raw bits on the wire:</div>
      <div className="journey-binary-bytes">
        {bytes.map((byte, i) => (
          <span key={i} style={{
            color: i < 4 ? color : "var(--color-text-tertiary)",
            fontWeight: i < 4 ? 600 : 400
          } as React.CSSProperties}>{byte}</span>
        ))}
        <span style={{ color: "var(--color-text-tertiary)" } as React.CSSProperties}>...</span>
      </div>
      <div className="journey-binary-note" style={{ color } as React.CSSProperties}>
        ^ first 4 bytes = "POST" in ASCII binary
      </div>
    </div>
  );
};
