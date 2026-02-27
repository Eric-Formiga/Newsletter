interface SubmitButtonProps {
  disabled?: boolean;
  children: React.ReactNode;
}

export default function SubmitButton({ disabled, children }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="w-2/5 px-4 py-3 bg-teal-500 text-white font-bold text-sm rounded-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
    >
      {children}
    </button>
  );
}
