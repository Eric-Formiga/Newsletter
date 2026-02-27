interface StatusMessageProps {
  status: 'idle' | 'sending' | 'success' | 'error';
}

export default function StatusMessage({ status }: StatusMessageProps) {
  if (status === 'success') {
    return (
      <div className="flex items-center justify-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium">
        <span>✓</span>
        <span>Obrigado por se inscrever!</span>
      </div>
    );
  }
  if (status === 'error') {
    return (
      <div className="flex items-center justify-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm font-medium">
        <span>✕</span>
        <span>Ocorreu um erro. Tente novamente.</span>
      </div>
    );
  }
  return null;
}
