import { useEffect, useRef, useState } from 'react';

// TaoWheel — reusable, data-driven circular selector.
// Ported from taomony-wheel-prototype.html: drag to rotate, snap to the
// nearest segment under the top pointer, center hub shows the selected label.
//
// Props:
//   segments       — [{ label }] (order defines the slices)
//   onSelect       — (label) => void, fired when the selected segment changes
//   labelFontSize  — ring label size (long labels may need a smaller value)

const CX = 200;
const CY = 200;
const R = 176; // outer slice radius
const RL = 116; // ring label radius

const norm = (a) => ((a % 360) + 360) % 360;

function pt(angleDeg, radius) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: CX + radius * Math.sin(rad), y: CY - radius * Math.cos(rad) };
}

// Split a label into 1-2 lines so it fits a narrow slice.
function toLines(label) {
  const words = label.split(' ').filter(Boolean);
  if (words.length === 1 || label.length <= 12) return [label];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

// Standard taiji (yin-yang) path: the black fish occupies the right half
// with its head (a full r/2 disk) at the top; the white fish's head sits
// at the bottom. Sweep flags: right half → clockwise; the bottom disk
// bulges right (excluded from black); the top disk bulges left (added).
function taijiPath(cx, cy, r) {
  const r2 = r / 2;
  return [
    `M ${cx} ${cy - r}`,
    `A ${r} ${r} 0 0 1 ${cx} ${cy + r}`,
    `A ${r2} ${r2} 0 0 0 ${cx} ${cy}`,
    `A ${r2} ${r2} 0 0 1 ${cx} ${cy - r}`,
    'Z',
  ].join(' ');
}

function TaoWheel({ segments, onSelect, labelFontSize = 12 }) {
  const svgRef = useRef(null);
  const dragRef = useRef({ dragging: false, startDeg: 0, startRot: 0 });
  const rotRef = useRef(0);
  const [rot, setRot] = useState(0);

  const N = segments.length;
  const step = N ? 360 / N : 0;
  const selectedIndex = N
    ? ((Math.round(norm(-rot) / step) % N) + N) % N
    : -1;

  // Keep a ref in sync so pointer/snap handlers never read stale state.
  useEffect(() => {
    rotRef.current = rot;
  }, [rot]);

  // Report selection changes upward (parent holds the "进入" action).
  useEffect(() => {
    if (selectedIndex >= 0) onSelect?.(segments[selectedIndex].label);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex]);

  if (N === 0) return null;

  const center = () => {
    const r = svgRef.current.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };
  const angleAt = (e) => {
    const c = center();
    return (Math.atan2(e.clientX - c.x, -(e.clientY - c.y)) * 180) / Math.PI;
  };

  // Ease-out snap to the nearest segment boundary.
  const snapTo = (target) => {
    const from = rotRef.current;
    const start = performance.now();
    const dur = 420;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      const next = from + (target - from) * ease;
      rotRef.current = next;
      setRot(next);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const handlePointerDown = (e) => {
    dragRef.current = {
      dragging: true,
      startDeg: angleAt(e),
      startRot: rotRef.current,
    };
    try {
      svgRef.current.setPointerCapture(e.pointerId);
    } catch {
      // pointer capture is best-effort
    }
    e.preventDefault();
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.dragging) return;
    let d = angleAt(e) - dragRef.current.startDeg;
    d = ((d + 540) % 360) - 180;
    const next = dragRef.current.startRot + d;
    rotRef.current = next;
    setRot(next);
  };

  const handlePointerEnd = () => {
    if (!dragRef.current.dragging) return;
    dragRef.current.dragging = false;
    snapTo(Math.round(rotRef.current / step) * step);
  };

  // Slices rotate as a group; their geometry is fixed.
  const slices = segments.map((s, i) => {
    const a0 = i * step - step / 2;
    const a1 = i * step + step / 2;
    const p0 = pt(a0, R);
    const p1 = pt(a1, R);
    const isSel = i === selectedIndex;
    return (
      <path
        key={i}
        d={`M ${CX} ${CY} L ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${R} ${R} 0 0 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} Z`}
        fill={isSel ? 'rgba(43,43,38,0.85)' : 'rgba(255,252,246,0.55)'}
        stroke={isSel ? '#3a3530' : 'rgba(58,53,48,0.12)'}
        strokeWidth={isSel ? 3 : 1.5}
      />
    );
  });

  // Labels stay upright and orbit with the rotation.
  const labels = segments.map((s, i) => {
    const pos = pt(norm(i * step + rot), RL);
    const lines = toLines(s.label);
    return (
      <text
        key={i}
        textAnchor="middle"
        fontSize={labelFontSize}
        fontWeight={600}
        fill={i === selectedIndex ? '#f7f3eb' : '#3a3530'}
      >
        {lines.map((ln, j) => (
          <tspan
            key={j}
            textAnchor="middle"
            x={pos.x}
            y={pos.y + (j - (lines.length - 1) / 2) * 15}
          >
            {ln}
          </tspan>
        ))}
      </text>
    );
  });

  // Center hub — taiji (yin-yang) mark, sized to match the smaller circle.
  const hubRadius = 36;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 400 400"
      className="w-full h-auto cursor-grab active:cursor-grabbing select-none"
      style={{ touchAction: 'none' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(58,53,48,0.10)" />
      <g transform={`rotate(${rot} ${CX} ${CY})`}>{slices}</g>
      <g>{labels}</g>
      <path d="M184 18 L216 18 L200 40 Z" fill="#3a3530" />
      <g>
        <circle cx={CX} cy={CY} r={hubRadius} fill="#fffdf8" />
        <path d={taijiPath(CX, CY, hubRadius)} fill="#2b2b26" />
        <circle
          cx={CX}
          cy={CY}
          r={hubRadius}
          fill="none"
          stroke="rgba(160,145,120,0.6)"
          strokeWidth={1}
        />
        {/* Eyes drawn last so they sit on top of both fish */}
        <circle
          cx={CX}
          cy={CY - hubRadius / 2}
          r={hubRadius / 6}
          fill="#fffdf8"
        />
        <circle
          cx={CX}
          cy={CY + hubRadius / 2}
          r={hubRadius / 6}
          fill="#2b2b26"
        />
      </g>
    </svg>
  );
}

export default TaoWheel;
