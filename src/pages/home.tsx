
import MailchimpForm from '../components/MailchimpForm';

function Home() {
  const actionUrl = import.meta.env.VITE_MAILCHIMP_ACTION_URL;

  return (
    <div className="flex w-full h-full items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        {actionUrl ? (
          <MailchimpForm actionUrl={actionUrl} />
        ) : (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-center text-sm">
            ⚠️ Configure VITE_MAILCHIMP_ACTION_URL no arquivo .env
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
