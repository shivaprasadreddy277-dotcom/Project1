'use client';

import { useState } from 'react';
import { JournalEntry } from '@/lib/types';
import { getJournalEntries, saveJournalEntry, getTopics, updateStudyStreak } from '@/lib/store';
import { Plus, Calendar, Clock, Smile, Meh, Frown, Zap } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const MOODS = [
  { value: 'great' as const, icon: Zap, label: 'Great', color: 'text-green-500' },
  { value: 'good' as const, icon: Smile, label: 'Good', color: 'text-blue-500' },
  { value: 'okay' as const, icon: Meh, label: 'Okay', color: 'text-yellow-500' },
  { value: 'struggling' as const, icon: Frown, label: 'Struggling', color: 'text-red-500' },
];

function getInitialEntries(): JournalEntry[] {
  if (typeof window === 'undefined') return [];
  return getJournalEntries().sort((a, b) => b.date.localeCompare(a.date));
}

function getInitialTopics(): { id: string; name: string }[] {
  if (typeof window === 'undefined') return [];
  return getTopics().map(t => ({ id: t.id, name: t.name }));
}

export default function Journal() {
  const [entries, setEntries] = useState<JournalEntry[]>(getInitialEntries);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    topicId: '',
    hoursStudied: 1,
    whatLearned: '',
    challenges: '',
    mood: 'good' as JournalEntry['mood'],
  });
  const [topics] = useState(getInitialTopics);

  const handleSubmit = () => {
    if (!form.whatLearned.trim()) return;
    saveJournalEntry({
      ...form,
      topicId: form.topicId || null,
    });
    updateStudyStreak();
    setEntries(getJournalEntries().sort((a, b) => b.date.localeCompare(a.date)));
    setShowForm(false);
    setForm({
      date: new Date().toISOString().split('T')[0],
      topicId: '',
      hoursStudied: 1,
      whatLearned: '',
      challenges: '',
      mood: 'good',
    });
  };

  const getTopicName = (id: string | null) => {
    if (!id) return 'General';
    return topics.find(t => t.id === id)?.name || 'Unknown';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Study Journal</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm transition-colors"
        >
          <Plus className="w-4 h-4" /> New Entry
        </button>
      </div>

      {showForm && (
        <div className="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Topic</label>
              <select
                value={form.topicId}
                onChange={e => setForm({ ...form, topicId: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg"
              >
                <option value="">General</option>
                {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Hours Studied</label>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={form.hoursStudied}
                onChange={e => setForm({ ...form, hoursStudied: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">What I Learned</label>
            <textarea
              value={form.whatLearned}
              onChange={e => setForm({ ...form, whatLearned: e.target.value })}
              placeholder="What did you learn today?"
              className="w-full h-24 px-3 py-2 text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Challenges</label>
            <textarea
              value={form.challenges}
              onChange={e => setForm({ ...form, challenges: e.target.value })}
              placeholder="Any challenges faced?"
              className="w-full h-16 px-3 py-2 text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Mood</label>
            <div className="flex gap-3">
              {MOODS.map(m => (
                <button
                  key={m.value}
                  onClick={() => setForm({ ...form, mood: m.value })}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-colors
                    ${form.mood === m.value
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}
                >
                  <m.icon className={`w-5 h-5 ${m.color}`} />
                  <span className="text-xs text-gray-600 dark:text-gray-400">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={handleSubmit} className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm">
              Save Entry
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {entries.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No journal entries yet. Start logging your study sessions!</p>
          </div>
        ) : (
          entries.map(entry => {
            const mood = MOODS.find(m => m.value === entry.mood);
            return (
              <div key={entry.id} className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {format(parseISO(entry.date), 'MMM d, yyyy')}
                    </span>
                    <span className="px-2 py-0.5 text-xs bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full">
                      {getTopicName(entry.topicId)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3.5 h-3.5" /> {entry.hoursStudied}h
                    </span>
                    {mood && <mood.icon className={`w-4 h-4 ${mood.color}`} />}
                  </div>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{entry.whatLearned}</p>
                {entry.challenges && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                    Challenge: {entry.challenges}
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
