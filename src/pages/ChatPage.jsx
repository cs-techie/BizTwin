import { useState } from 'react';
import Button from '../components/Button';
import ErrorState from '../components/ErrorState';
import Input from '../components/Input';
import { sendChatMessage } from '../services/api';

function ChatPage() {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([
    {
      role: 'ai',
      text: '👋 Welcome to BizTwin AI Assistant! I can help you with revenue optimization, risk analysis, inventory management, and strategic recommendations.',
    },
  ]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (customMessage = null) => {
    const textToSend = customMessage || message.trim();
    if (!textToSend) return;

    setError('');
    const userMessage = { role: 'user', text: textToSend };
    setChat((prev) => [...prev, userMessage]);
    setMessage('');

    try {
      setLoading(true);
      const data = await sendChatMessage({ message: textToSend });
      setChat((prev) => [...prev, { role: 'ai', text: data.answer }]);
    } catch (err) {
      setError(err.message || 'Unable to send message.');
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    { icon: '📦', text: 'What should I restock?' },
    { icon: '📊', text: 'Show today\'s summary' },
    { icon: '💰', text: 'How to optimize revenue?' },
    { icon: '⚠️', text: 'What are the risks?' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Chat Section */}
      <div className="lg:col-span-2 bg-slate-900/40 rounded-xl border border-white/10 flex flex-col h-[600px]">
        {/* Header */}
        <div className="border-b border-white/10 px-6 py-4">
          <h2 className="text-xl font-bold text-white">AI Chat Assistant</h2>
          <p className="text-xs text-slate-400 mt-1">Get instant business insights</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 p-6">
          {chat.map((item, index) => (
            <div
              key={`${item.role}-${index}`}
              className={`flex ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-4 py-3 rounded-lg text-sm ${
                  item.role === 'user'
                    ? 'bg-brand-500 text-white rounded-br-none'
                    : 'bg-slate-800 text-slate-100 rounded-bl-none border border-white/10'
                }`}
              >
                <p className="leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-800 text-slate-100 rounded-lg px-4 py-3 text-sm border border-white/10">
                <span className="animate-pulse">Thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-white/10 p-4 space-y-3">
          <div className="flex gap-2">
            <Input
              placeholder="Ask BizTwin AI..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !loading) handleSend();
              }}
              disabled={loading}
              className="flex-1"
            />
            <Button onClick={() => handleSend()} isLoading={loading} className="bg-brand-500 hover:bg-brand-600">
              Send
            </Button>
          </div>
          {error && <ErrorState text={error} />}
        </div>
      </div>

      {/* Sidebar with Quick Questions */}
      <div className="space-y-4">
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Questions</h3>
          <div className="space-y-2">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q.text)}
                disabled={loading}
                className="w-full text-left text-sm bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 px-3 py-2 rounded-lg transition border border-white/10 hover:border-brand-500/50"
              >
                <span className="mr-2">{q.icon}</span>
                {q.text}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-3">Tips</h3>
          <ul className="text-xs text-slate-400 space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>Ask about inventory, revenue, or strategy</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Use quick buttons for common questions</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>AI learns from your business context</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Get actionable insights instantly</span>
            </li>
          </ul>
        </div>

        <div className="bg-brand-500/10 rounded-xl p-4 border border-brand-500/30">
          <p className="text-sm text-brand-300">
            <span className="font-semibold">💡 Pro Tip:</span><br/>
            Use specific questions for better insights about your business metrics.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
