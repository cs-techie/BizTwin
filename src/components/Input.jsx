import { cx } from '../utils/formatters';

function Input({ className, ...props }) {
  return (
    <input
      className={cx(
        'w-full rounded-lg border border-white/10 bg-slate-900/60 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none',
        className,
      )}
      {...props}
    />
  );
}

export default Input;
