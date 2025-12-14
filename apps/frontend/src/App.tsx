import { useEffect, useState } from 'react';

function getApiUrl() {
  return import.meta.env.VITE_API_URL ?? '/api';
}

export function App() {
  const [backendStatus, setBackendStatus] = useState<'loading' | 'ok' | 'error'>('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      try {
        const response = await fetch(`${getApiUrl()}/health`, { signal: controller.signal });
        setBackendStatus(response.ok ? 'ok' : 'error');
      } catch {
        setBackendStatus('error');
      }
    }

    void run();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <main style={{ fontFamily: 'system-ui', padding: 24 }}>
      <h1>Frontend</h1>
      <p>Backend health: {backendStatus}</p>
    </main>
  );
}
