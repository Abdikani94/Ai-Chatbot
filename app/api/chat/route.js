import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request) {
  const { messages } = await request.json();

  const userMessages = messages.filter(m => m.role !== 'system');

  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: userMessages,
    max_tokens: 500,
  });

  const reply = response.choices[0].message.content;
  return Response.json({ reply });
}