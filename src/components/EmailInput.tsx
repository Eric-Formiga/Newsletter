interface EmailInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function EmailInput({ value, onChange }: EmailInputProps) {
  return (
    <input
      id="email"
      type="email"
      required
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="seu@email.com"
      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
    />
  );
}
