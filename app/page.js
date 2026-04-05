'use client';
import { useState } from 'react';

export default function Home() {
  const [messages, setMessages] = useState([
    { role: 'system', content: 'You are a helpful assistant.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;
    const newMessages = [
      ...messages,
      { role: 'user', content: input }
      ];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: newMessages }),
    });
    const data = await res.json();
    setMessages([
      ...newMessages,
      { role: 'assistant', content: data.reply }
    ]);
    setLoading(false);
  }

  return (
    <main className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">AI Chatbot</h1>
      <div className="border rounded-lg p-4 h-96 overflow-y-auto mb-4">
        {messages.slice(1).map((m, i) => (
          <div key={i} className={`mb-3 ${m.role==='user' ? 'text-right' : ''}`}>
            <span className={`inline-block px-3 py-2 rounded-lg text-sm
              ${m.role==='user'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-800'}`}>
              {m.content}
            </span>
          </div>
        ))}
        {loading && <div className="text-gray-400 text-sm">Jawaabaya...</div>}
      </div>
       <div className="flex gap-2">
        <input
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key==='Enter' && sendMessage()}
          placeholder="Su'aal weydii..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm"
        >Dir</button>
      </div>
    </main>
  );
}