import { cx } from '../utils/formatters';

function Button({ children, className, isLoading = false, ...props }) {
  return (
    <button
      className={cx(
        'rounded-lg bg-brand-500 px-4 py-2 font-medium text-slate-900 transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70',
        className,
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? 'Loading...' : children}
    </button>
  );
}

export default Button;
