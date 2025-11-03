'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send, Bot, User as UserIcon } from 'lucide-react';
import { askAI } from '@/lib/api';
import { useAuthProtection } from '@/hooks/useAuthProtection';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function ChatPage() {
  useAuthProtection(); // Protect this page
  
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai'; content: string }>>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      // Call real AI API
      const response = await askAI(userMessage);
      const aiResponse = response.data?.reply || 'Sorry, no response from AI.';
      setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: 'Sorry, I encountered an error connecting to the AI. Please make sure the backend is running on http://localhost:8001' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 transition">
                <ArrowLeft className="w-6 h-6" />
              </Link>
              <Link href="/dashboard" className="text-xl font-bold text-blue-600 hover:text-blue-700 transition">
                TaxSmart
              </Link>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/calculator" className="text-gray-600 hover:text-blue-600 transition font-medium">
                Calculator
              </Link>
              <Link href="/chat" className="text-blue-600 font-semibold">
                AI Assistant
              </Link>
              <Link href="/history" className="text-gray-600 hover:text-blue-600 transition font-medium">
                History
              </Link>
              <Link href="/profile" className="text-gray-600 hover:text-blue-600 transition font-medium">
                Profile
              </Link>
            </nav>
          </div>
          <div className="mt-2">
            <h1 className="text-lg font-bold text-gray-900">AI Tax Assistant</h1>
            <p className="text-sm text-gray-600">Ask any Nigerian tax question</p>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
          {/* Messages */}
          <div className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <Bot className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome to TaxSmart AI
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Ask me anything about Nigerian taxes!
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                    <button
                      onClick={() => setInput('What is PAYE tax?')}
                      className="p-4 bg-blue-50 rounded-lg text-left hover:bg-blue-100 transition"
                    >
                      <p className="font-semibold text-blue-900">What is PAYE tax?</p>
                      <p className="text-sm text-blue-700 mt-1">Learn about Pay As You Earn</p>
                    </button>
                    <button
                      onClick={() => setInput('How is VAT calculated?')}
                      className="p-4 bg-green-50 rounded-lg text-left hover:bg-green-100 transition"
                    >
                      <p className="font-semibold text-green-900">How is VAT calculated?</p>
                      <p className="text-sm text-green-700 mt-1">Understanding VAT rates</p>
                    </button>
                    <button
                      onClick={() => setInput('What are tax reliefs in Nigeria?')}
                      className="p-4 bg-purple-50 rounded-lg text-left hover:bg-purple-100 transition"
                    >
                      <p className="font-semibold text-purple-900">Tax reliefs?</p>
                      <p className="text-sm text-purple-700 mt-1">Available deductions</p>
                    </button>
                    <button
                      onClick={() => setInput('When is tax filing deadline?')}
                      className="p-4 bg-orange-50 rounded-lg text-left hover:bg-orange-100 transition"
                    >
                      <p className="font-semibold text-orange-900">Filing deadline?</p>
                      <p className="text-sm text-orange-700 mt-1">Important dates</p>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.role === 'ai' && (
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <Bot className="w-5 h-5 text-white" />
                        </div>
                      )}
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                          message.role === 'user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      </div>
                      {message.role === 'user' && (
                        <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <UserIcon className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                  {loading && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div className="bg-gray-100 rounded-2xl px-4 py-3">
                        <div className="flex gap-2">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="p-4 border-t bg-gray-50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Nigerian taxes..."
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}
