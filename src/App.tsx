import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// form component that uses Tailwind classes and can post to a Mailchimp list
import MailchimpForm from './components/MailchimpForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="max-w-3xl mx-auto text-center mb-12">
        <div>
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1 className="text-3xl font-bold mt-4">Vite + React</h1>
      </header>

      <main className="max-w-3xl mx-auto">
        {/* example count card kept for reference */}
        <div className="card mb-8">
          <button
            onClick={() => setCount((count) => count + 1)}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            count is {count}
          </button>
          <p className="mt-2">
            Edit <code>src/App.tsx</code> and save to test HMR
          </p>
        </div>

        {/* mailchimp signup form */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Assine nossa newsletter</h2>
          <MailchimpForm actionUrl="https://<dc>.list-manage.com/subscribe/post?u=<your_u>&id=<your_id>" />
          {/* replace the URL above with the one Mailchimp gives you */}
        </section>
      </main>

      <footer className="text-center mt-12 text-sm text-gray-500">
        <p>Click on the Vite and React logos to learn more</p>
      </footer>
    </div>
  )
}

export default App
