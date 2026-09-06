'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Sparkles } from 'lucide-react';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const SYSTEM_PROMPT = `You are CrimeBot, an AI assistant for India Crime Analytics. You have access to the following data:
- Total crimes across India (2018-2025): 5,112,211
- 30 states/UTs covered
- 8 crime categories: Theft, Assault, Homicide, Rape, Kidnapping, Robbery, Cybercrime, Human Trafficking
- Data from 2018 to 2025

Answer questions about crime statistics, trends, state comparisons, and safety. Be concise, factual, and helpful. Use the data context when relevant. If asked something outside your knowledge, say so politely.`;

export default function CrimeBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Namaste! 🇮🇳 I'm CrimeBot — your AI assistant for this dashboard. Ask me anything about India crime statistics!" },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMessage: Message = { role: 'user', content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    if (!apiKey) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Please set NEXT_PUBLIC_GEMINI_API_KEY in your environment.' },
      ]);
      setLoading(false);
      return;
    }

    try {
      const history = messages
        .concat(userMessage)
        .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: history,
          }),
        }
      );

      if (!res.ok) {
        const errorBody = await res.json().catch(() => null);
        const errorMsg = errorBody?.error?.message || `API error: ${res.status}`;

        if (res.status === 429) {
          setMessages((prev) => [
            ...prev,
            { role: 'assistant', content: `Quota exceeded for this API key. Try again later or use a different key.\n\n> ${errorMsg.split('\n')[0]}` },
          ]);
        } else {
          setMessages((prev) => [
            ...prev,
            { role: 'assistant', content: `Error: ${errorMsg}` },
          ]);
        }
        setLoading(false);
        return;
      }

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';

      setMessages((prev) => [...prev, { role: 'assistant', content: text }]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Something went wrong: ${msg}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-105 transition-all"
        whileTap={{ scale: 0.9 }}
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? <X className="w-6 h-6 text-white" /> : <MessageSquare className="w-6 h-6 text-white" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 h-[100dvh] w-full bg-white dark:bg-[#13131a] flex flex-col overflow-hidden sm:inset-auto sm:bottom-24 sm:right-6 sm:h-auto sm:w-96 sm:max-h-[500px] sm:rounded-2xl sm:border sm:border-gray-200 sm:shadow-2xl dark:border-white/10"
          >
            <div className="px-4 py-3 border-b border-gray-200 dark:border-white/10 flex items-center gap-2 shrink-0">
              <Bot className="w-5 h-5 text-orange-500" />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">CrimeBot AI</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="ml-auto flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors sm:hidden"
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-orange-500 text-white rounded-2xl rounded-br-sm'
                        : 'bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white rounded-2xl rounded-bl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-white/10 rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="px-4 py-3 border-t border-gray-200 dark:border-white/10 shrink-0 space-y-2">
              <div className="flex gap-1.5 overflow-x-auto scrollbar-thin pb-1">
                {['Top 5 dangerous states?', 'Safest states?', 'Cybercrime trends', 'Uttar Pradesh stats', 'Compare Delhi & Mumbai'].map((q) => (
                  <button
                    key={q}
                    onClick={() => { setInput(q); }}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-white/5 text-[10px] text-gray-500 dark:text-gray-400 whitespace-nowrap hover:bg-orange-100 dark:hover:bg-orange-500/10 hover:text-orange-500 transition-colors shrink-0"
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    {q}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about crime data..."
                  className="flex-1 bg-gray-100 dark:bg-white/5 border-none rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-orange-500/30"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shrink-0 hover:bg-orange-600 transition-colors"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
