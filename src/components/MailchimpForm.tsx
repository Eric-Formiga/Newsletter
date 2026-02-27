import { useState } from 'react';

import useMailchimp from '../hooks/useMailchimp';
import EmailInput from './EmailInput';
import SubmitButton from './SubmitButton';
import StatusMessage from './StatusMessage';

interface MailchimpFormProps {
  actionUrl: string;
}

export default function MailchimpForm({ actionUrl }: MailchimpFormProps) {
  const [email, setEmail] = useState('');
  const { status, subscribe } = useMailchimp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    subscribe(email, actionUrl);
    setEmail('');
  };

  return (
    <div className="w-full flex flex-col gap-4 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-lg p-8 flex flex-col gap-8"
      >
        {/* Header */}
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Fique por dentro
          </h1>
          <p className="text-sm text-gray-600">
            Receba atualizações exclusivas
          </p>
        </div>

        {/* Form Fields */}
        <div className="max-w-md border border-gray-200 rounded-lg m-3 p-3 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-xs font-bold text-gray-700 tracking-widest uppercase">
              Email
            </label>
            <EmailInput value={email} onChange={setEmail} />
          </div>

          <div className="w-full flex justify-center">
            <SubmitButton disabled={status === 'sending'}>
              {status === 'sending' ? 'ENVIANDO...' : 'INSCREVER'}
            </SubmitButton>
          </div>
        </div>
      </form>

      {/* Status Message */}
      <StatusMessage status={status} />
    </div>
  );
}
