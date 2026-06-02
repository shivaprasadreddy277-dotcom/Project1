'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Trash2, Sparkles, Key, X, Check } from 'lucide-react';
import { ChatMessage } from '@/lib/types';
import { getChatMessages, saveChatMessage, clearChat, getTopics, getJournalEntries, getStudyStreak, getRevisionItems, getTasks } from '@/lib/store';
import { getGeminiKey, setGeminiKey, removeGeminiKey, askGemini } from '@/lib/gemini';
import { generateFallbackResponse } from '@/lib/knowledge-base';

function getInitialMessages(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  return getChatMessages();
}

function getInitialKey(): boolean {
  if (typeof window === 'undefined') return false;
  return !!getGeminiKey();
}

function buildContext(): string {
  if (typeof window === 'undefined') return '';
  const topics = getTopics();
  const entries = getJournalEntries();
  const streak = getStudyStreak();
  const revisions = getRevisionItems();
  const tasks = getTasks();

  const totalHours = entries.reduce((sum, e) => sum + e.hoursStudied, 0);
  const topicNames = topics.map(t => `${t.name} (${t.status})`).join(', ');
  const dueRevisions = revisions.filter(r => r.nextReview <= new Date().toISOString().split('T')[0]);
  const pendingTasks = tasks.filter(t => t.status !== 'completed');

  return `Topics: ${topicNames || 'None yet'}
Total study hours: ${totalHours.toFixed(1)}
Current streak: ${streak.currentStreak} days (best: ${streak.longestStreak})
Due reviews: ${dueRevisions.length}
Pending tasks: ${pendingTasks.length}
Journal entries: ${entries.length}`;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(getInitialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasKey, setHasKey] = useState<boolean>(getInitialKey);
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [keyInput, setKeyInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSaveKey = () => {
    if (keyInput.trim()) {
      setGeminiKey(keyInput.trim());
      setHasKey(true);
      setShowKeyInput(false);
      setKeyInput('');
    }
  };

  const handleRemoveKey = () => {
    removeGeminiKey();
    setHasKey(false);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = saveChatMessage({ role: 'user', content: input.trim() });
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input.trim();
    setInput('');
    setIsTyping(true);

    let response: string;
    if (hasKey) {
      const context = buildContext();
      response = await askGemini(currentInput, context);
    } else {
      await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500));
      response = generateFallbackResponse(currentInput);
    }

    const assistantMsg = saveChatMessage({ role: 'assistant', content: response });
    setMessages(prev => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  const handleClear = () => {
    clearChat();
    setMessages([]);
  };

  const quickActions = [
    'Explain machine learning in simple terms',
    'What should I study today?',
    'Give me a study plan for this week',
    'How does spaced repetition work?',
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-2rem)] max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">AI Study Tutor</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {hasKey ? 'Powered by Google Gemini — ask me anything!' : 'Built-in knowledge ready — add Gemini key for unlimited topics'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowKeyInput(!showKeyInput)}
            className={`p-2 rounded-lg transition-colors ${
              hasKey
                ? 'text-green-500 hover:bg-green-50 dark:hover:bg-green-500/10'
                : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
            title={hasKey ? 'API key configured' : 'Set API key'}
          >
            <Key className="w-5 h-5" />
          </button>
          {messages.length > 0 && (
            <button
              onClick={handleClear}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
              title="Clear chat"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* API Key Input */}
      {showKeyInput && (
        <div className="mb-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Enter your Google Gemini API key. Get one free at{' '}
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">
              aistudio.google.com
            </a>
          </p>
          <div className="flex gap-2">
            <input
              type="password"
              value={keyInput}
              onChange={e => setKeyInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSaveKey()}
              placeholder="AIzaSy..."
              className="flex-1 px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg
                bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <button onClick={handleSaveKey} className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg">
              <Check className="w-4 h-4" />
            </button>
            <button onClick={() => setShowKeyInput(false)} className="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
              <X className="w-4 h-4" />
            </button>
          </div>
          {hasKey && (
            <button onClick={handleRemoveKey} className="mt-2 text-xs text-red-500 hover:underline">
              Remove saved key
            </button>
          )}
        </div>
      )}

      <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Sparkles className="w-12 h-12 text-indigo-300 dark:text-indigo-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Your Personal AI Tutor
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md">
              Ask me to explain any topic, answer your doubts, or help plan your studies. No need to search elsewhere!
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-md">
              {quickActions.map(action => (
                <button
                  key={action}
                  onClick={() => setInput(action)}
                  className="px-4 py-2 text-sm text-left bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600
                    rounded-lg hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors
                    text-gray-700 dark:text-gray-300"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl whitespace-pre-line text-sm ${
                msg.role === 'user'
                  ? 'bg-indigo-500 text-white rounded-tr-md'
                  : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-md shadow-sm'
              }`}
            >
              {msg.content}
            </div>
            {msg.role === 'user' && (
              <div className="flex-shrink-0 w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white dark:bg-gray-700 px-4 py-3 rounded-2xl rounded-tl-md shadow-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
          placeholder={hasKey ? 'Ask me anything — explain a topic, answer doubts...' : 'Ask about Python, ML, DSA, React, Physics, Math...'}
          className="flex-1 px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl
            bg-white dark:bg-gray-800 text-gray-900 dark:text-white
            focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim()}
          className="px-4 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed
            text-white rounded-xl transition-colors"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
