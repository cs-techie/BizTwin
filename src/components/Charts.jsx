import React from 'react';

export const LineChart = ({ data, xKey, yKey, title }) => {
  if (!data || data.length === 0) return <div className="text-slate-400">No data available</div>;

  const maxValue = Math.max(...data.map(d => d[yKey]));
  const width = 100;
  const height = 200;
  const padding = 40;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;

  const points = data.map((item, idx) => {
    const x = (idx / (data.length - 1)) * chartWidth + padding;
    const y = height - ((item[yKey] / maxValue) * chartHeight + padding);
    return `${x},${y}`;
  });

  return (
    <div className="w-full">
      {title && <h4 className="text-sm font-semibold text-slate-200 mb-2">{title}</h4>}
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-48 text-slate-400">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((val, idx) => (
          <line
            key={`grid-${idx}`}
            x1={padding}
            y1={height - (val * chartHeight + padding)}
            x2={width - padding}
            y2={height - (val * chartHeight + padding)}
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.2"
          />
        ))}
        
        {/* Axes */}
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="currentColor" strokeWidth="1" />
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="currentColor" strokeWidth="1" />
        
        {/* Line */}
        <polyline
          points={points.join(' ')}
          fill="none"
          stroke="rgb(16, 185, 129)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        
        {/* Points */}
        {points.map((point, idx) => {
          const [x, y] = point.split(',').map(Number);
          return (
            <circle
              key={`point-${idx}`}
              cx={x}
              cy={y}
              r="2.5"
              fill="rgb(16, 185, 129)"
            />
          );
        })}
      </svg>
      <div className="text-xs text-slate-400 mt-1">
        {data.length} data points
      </div>
    </div>
  );
};

export const BarChart = ({ data, xKey, yKey, title, colors }) => {
  if (!data || data.length === 0) return <div className="text-slate-400">No data available</div>;

  const maxValue = Math.max(...data.map(d => d[yKey]));
  const barWidth = 100 / data.length;

  return (
    <div className="w-full">
      {title && <h4 className="text-sm font-semibold text-slate-200 mb-2">{title}</h4>}
      <div className="flex items-end justify-between gap-1 h-40">
        {data.map((item, idx) => {
          const height = (item[yKey] / maxValue) * 100;
          return (
            <div key={idx} className="flex-1 flex flex-col items-center">
              <div className="w-full flex justify-center mb-2">
                <div
                  className={`w-full ${colors ? colors[idx % colors.length] : 'bg-green-500'} rounded-t opacity-80 hover:opacity-100 transition-opacity`}
                  style={{ height: `${height}px`, minHeight: '4px' }}
                  title={`${item[xKey]}: ${item[yKey]}`}
                />
              </div>
              <span className="text-xs text-slate-400 text-center truncate w-full">
                {String(item[xKey]).substring(0, 5)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const PieChart = ({ data, valueKey, labelKey, title }) => {
  if (!data || data.length === 0) return <div className="text-slate-400">No data available</div>;

  const total = data.reduce((sum, item) => sum + item[valueKey], 0);
  const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  let currentAngle = 0;
  const slices = data.map((item, idx) => {
    const sliceAngle = (item[valueKey] / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;
    currentAngle = endAngle;

    const radius = 70;
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = 100 + radius * Math.cos(startRad);
    const y1 = 100 + radius * Math.sin(startRad);
    const x2 = 100 + radius * Math.cos(endRad);
    const y2 = 100 + radius * Math.sin(endRad);

    const largeArc = sliceAngle > 180 ? 1 : 0;
    const path = `M 100 100 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    return (
      <path
        key={idx}
        d={path}
        fill={colors[idx % colors.length]}
        stroke="rgb(15, 23, 42)"
        strokeWidth="2"
        opacity="0.85"
      />
    );
  });

  return (
    <div className="w-full">
      {title && <h4 className="text-sm font-semibold text-slate-200 mb-2">{title}</h4>}
      <div className="flex gap-4">
        <svg viewBox="0 0 200 200" className="w-32 h-32 flex-shrink-0">
          {slices}
        </svg>
        <div className="flex-1 text-xs space-y-1">
          {data.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors[idx % colors.length] }}
              />
              <span className="text-slate-300 flex-1">{item[labelKey]}</span>
              <span className="text-slate-400">{((item[valueKey] / total) * 100).toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DataGrid = ({ data, columns, title }) => {
  if (!data || data.length === 0) return <div className="text-slate-400">No data available</div>;

  return (
    <div className="w-full">
      {title && <h4 className="text-sm font-semibold text-slate-200 mb-2">{title}</h4>}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-700">
              {columns.map(col => (
                <th key={col.key} className="text-left p-2 text-slate-400 font-semibold">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/50">
                {columns.map(col => (
                  <td key={col.key} className="p-2 text-slate-300">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const StatBox = ({ label, value, unit, trend, color = 'green' }) => {
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
  const trendColor = trend === 'up' ? 'text-green-400' : trend === 'down' ? 'text-red-400' : 'text-slate-400';

  return (
    <div className={`bg-slate-900/40 border border-${color}-500/20 rounded-lg p-4`}>
      <div className="text-xs text-slate-400 mb-1">{label}</div>
      <div className="flex items-baseline gap-2">
        <div className="text-xl font-bold text-slate-100">{value}</div>
        {unit && <div className="text-xs text-slate-500">{unit}</div>}
      </div>
      {trend && (
        <div className={`text-xs mt-2 ${trendColor}`}>
          {trendIcon} {trend === 'up' ? 'Increasing' : trend === 'down' ? 'Decreasing' : 'Stable'}
        </div>
      )}
    </div>
  );
};
