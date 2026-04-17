import { cx } from '../utils/formatters';

function StatusBadge({ label, tone = 'green' }) {
  const toneMap = {
    green: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    amber: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  };

  return (
    <span className={cx('inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium', toneMap[tone])}>
      {label}
    </span>
  );
}

export default StatusBadge;
