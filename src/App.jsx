import { ChatKit, useChatKit } from '@openai/chatkit-react';

function App() {
  const { control } = useChatKit({
    api: {
      async getClientSecret(existing) {
        console.log('getClientSecret called, existing:', existing);

        // Fetch client secret from backend
        const res = await fetch('/api/chatkit/session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        console.log('Response status:', res.status);
        const data = await res.json();
        console.log('Got client secret:', data.client_secret);

        return data.client_secret;
      },
    },
  });

  console.log('ChatKit control:', control);

  return (
    <div style={{
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1rem',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: 'white', marginBottom: '1rem' }}>
        ChatKit Demo
      </h1>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden',
        width: '400px',
        height: '600px',
        display: 'flex'
      }}>
        <ChatKit control={control} className="chatkit-container" />
      </div>
    </div>
  );
}

export default App;
