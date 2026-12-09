import React from 'react';

interface AreaChartProps {
  data: number[];
  labels: string[];
  height?: number;
  color?: string;
  fillGradient?: string[];
  tooltipPrefix?: string;
  tooltipSuffix?: string;
}

export const CustomAreaChart: React.FC<AreaChartProps> = ({
  data,
  labels,
  height = 180,
  color = '#a855f7',
  fillGradient = ['rgba(168, 85, 247, 0.4)', 'rgba(168, 85, 247, 0.0)'],
  tooltipSuffix = '',
}) => {
  const maxVal = Math.max(...data, 1);
  const minVal = Math.min(...data, 0);
  const range = maxVal - minVal || 1;
  const padding = 20;

  const width = 500;
  const graphHeight = height - padding * 2;

  const points = data.map((val, idx) => {
    const x = padding + (idx / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((val - minVal) / range) * graphHeight;
    return { x, y, val };
  });

  const pathD = points.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cp1x = prev.x + (pt.x - prev.x) / 2;
    const cp1y = prev.y;
    const cp2x = prev.x + (pt.x - prev.x) / 2;
    const cp2y = pt.y;
    return `${acc} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  const gradientId = `chartGradient_${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className="relative w-full" style={{ height }}>
      <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fillGradient[0]} />
            <stop offset="100%" stopColor={fillGradient[1]} />
          </linearGradient>
        </defs>

        <path d={areaD} fill={`url(#${gradientId})`} />
        <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {points.map((pt, i) => (
          <g key={i} className="group cursor-pointer">
            <circle cx={pt.x} cy={pt.y} r="4" fill="#0c0a12" stroke={color} strokeWidth="2" className="transition-all group-hover:r-6" />
            <g className="opacity-0 group-hover:opacity-100 transition-opacity">
              <rect x={Math.min(Math.max(pt.x - 35, 0), width - 70)} y={Math.max(pt.y - 30, 0)} width="70" height="24" rx="6" fill="#181325" stroke="rgba(255,255,255,0.1)" />
              <text x={Math.min(Math.max(pt.x, 35), width - 35)} y={Math.max(pt.y - 14, 16)} fill="#f4efe9" fontSize="10" textAnchor="middle" fontWeight="bold">
                {pt.val.toLocaleString()}{tooltipSuffix}
              </text>
            </g>
          </g>
        ))}
      </svg>

      <div className="flex justify-between mt-2 px-2 text-[10px] text-textMuted font-medium">
        {labels.map((lbl, idx) => (
          <span key={idx}>{lbl}</span>
        ))}
      </div>
    </div>
  );
};
