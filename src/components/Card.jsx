import { cx } from '../utils/formatters';

function Card({ title, value, subtitle, className, children, badge }) {
  return (
    <div className={cx('bg-slate-900/40 rounded-xl p-6 border border-white/10 transition hover:border-white/20', className)}>
      <div className="flex items-start justify-between mb-2">
        <div>
          {title && <p className="text-xs uppercase tracking-wide text-slate-400 font-medium">{title}</p>}
          {value && <p className="mt-2 text-3xl font-bold text-white">{value}</p>}
        </div>
        {badge && <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-300">{badge}</span>}
      </div>
      {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
      {children}
    </div>
  );
}

export default Card;
