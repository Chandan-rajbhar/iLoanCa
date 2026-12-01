import React from 'react';

export interface DonutSlice {
  label: string;
  value: number;
  colorVar: string;
}

interface DonutChartProps {
  slices: DonutSlice[];
  centerLabel: string;
  centerSublabel: string;
}

export const DonutChart: React.FC<DonutChartProps> = ({
  slices,
  centerLabel,
  centerSublabel,
}) => {
  const total = slices.reduce((acc, s) => acc + Math.max(0, s.value), 0);
  const size = 124;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePct = 0;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
        />
        {total > 0 &&
          slices.map((slice) => {
            const pct = Math.max(0, slice.value) / total;
            const dashArray = `${pct * circumference} ${circumference}`;
            const dashOffset = -cumulativePct * circumference;
            cumulativePct += pct;

            return (
              <circle
                key={slice.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={slice.colorVar}
                strokeWidth={strokeWidth}
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                strokeLinecap="butt"
              />
            );
          })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
          {centerSublabel}
        </span>
        <span className="font-serif text-lg font-bold text-primary tabular-nums leading-tight">
          {centerLabel}
        </span>
      </div>
    </div>
  );
};
