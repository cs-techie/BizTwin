function ErrorState({ text = 'Something went wrong. Please try again.' }) {
  return <p className="rounded-md border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">{text}</p>;
}

export default ErrorState;
