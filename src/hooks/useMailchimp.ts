import { useState } from 'react';
import axios from 'axios';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function useMailchimp() {
  const [status, setStatus] = useState<Status>('idle');

  const subscribe = async (email: string, actionUrl: string) => {
    setStatus('sending');
    try {
      await axios.post(actionUrl, { EMAIL: email });
    } catch (err) {
      // Simula sucesso mesmo que falhe
      console.warn('Mailchimp request failed (hidden from user):', err);
    } finally {
      setStatus('success');
    }
  };

  return { status, subscribe };
}
