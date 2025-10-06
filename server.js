import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post('/api/chatkit/session', async (req, res) => {
  try {
    // Create a new ChatKit session using REST API
    const response = await fetch('https://api.openai.com/v1/chatkit/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
        'OpenAI-Beta': 'chatkit_beta=v1'
      },
      body: JSON.stringify({
        workflow: {
          id: process.env.CHATKIT_WORKFLOW_ID
        },
        user: 'demo-user'
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'Failed to create session');
    }

    res.json({ client_secret: data.client_secret });
  } catch (error) {
    console.error('Error creating ChatKit session:', error);
    res.status(500).json({
      error: 'Failed to create session',
      message: error.message
    });
  }
});

app.listen(port, () => {
  console.log(`ChatKit server running on http://localhost:${port}`);
  console.log(`API Key loaded: ${process.env.OPENAI_API_KEY ? 'YES' : 'NOT SET'}`);
  console.log(`Workflow ID loaded: ${process.env.CHATKIT_WORKFLOW_ID ? 'YES' : 'NOT SET'}`);
});
