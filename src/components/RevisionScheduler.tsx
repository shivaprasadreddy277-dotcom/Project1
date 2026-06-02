'use client';

import { useState } from 'react';
import { RevisionItem } from '@/lib/types';
import { getRevisionItems, saveRevisionItem, completeRevision, getTopics } from '@/lib/store';
import { Calendar, CheckCircle2, Clock, Plus, RotateCcw } from 'lucide-react';
import { format, parseISO, isToday, isPast } from 'date-fns';

const STAGE_COLORS: Record<string, string> = {
  first: 'bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400',
  second: 'bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400',
  third: 'bg-yellow-100 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
  fourth: 'bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400',
  mastered: 'bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400',
};

const STAGE_LABELS: Record<string, string> = {
  first: '1st Review',
  second: '2nd Review',
  third: '3rd Review',
  fourth: '4th Review',
  mastered: 'Mastered',
};

function getInitialData() {
  if (typeof window === 'undefined') return { items: [] as RevisionItem[], topics: [] as { id: string; name: string }[] };
  return {
    items: getRevisionItems(),
    topics: getTopics().map(t => ({ id: t.id, name: t.name })),
  };
}

export default function RevisionScheduler() {
  const [data, setData] = useState(getInitialData);
  const [addingTopicId, setAddingTopicId] = useState('');
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(80);

  const { items, topics } = data;

  const loadData = () => {
    setData({
      items: getRevisionItems(),
      topics: getTopics().map(t => ({ id: t.id, name: t.name })),
    });
  };

  const handleAddRevision = () => {
    if (!addingTopicId) return;
    saveRevisionItem({ topicId: addingTopicId });
    setAddingTopicId('');
    loadData();
  };

  const handleCompleteRevision = (id: string) => {
    completeRevision(id, confidence);
    setReviewingId(null);
    setConfidence(80);
    loadData();
  };

  const getTopicName = (id: string) => topics.find(t => t.id === id)?.name || 'Unknown';

  const dueItems = items.filter(i => i.stage !== 'mastered' && (isToday(parseISO(i.nextReview)) || isPast(parseISO(i.nextReview))));
  const upcomingItems = items.filter(i => i.stage !== 'mastered' && !isToday(parseISO(i.nextReview)) && !isPast(parseISO(i.nextReview)));
  const masteredItems = items.filter(i => i.stage === 'mastered');

  const availableTopics = topics.filter(t => !items.some(i => i.topicId === t.id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Revision Scheduler</h2>
        <div className="flex items-center gap-2">
          <select
            value={addingTopicId}
            onChange={e => setAddingTopicId(e.target.value)}
            className="px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg"
          >
            <option value="">Select topic...</option>
            {availableTopics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
          <button
            onClick={handleAddRevision}
            disabled={!addingTopicId}
            className="flex items-center gap-1 px-3 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white rounded-lg text-sm"
          >
            <Plus className="w-4 h-4" /> Schedule
          </button>
        </div>
      </div>

      {dueItems.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4" /> Due for Review ({dueItems.length})
          </h3>
          <div className="space-y-2">
            {dueItems.map(item => (
              <div key={item.id} className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-red-200 dark:border-red-800/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-gray-900 dark:text-white">{getTopicName(item.topicId)}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${STAGE_COLORS[item.stage]}`}>
                      {STAGE_LABELS[item.stage]}
                    </span>
                  </div>
                  {reviewingId === item.id ? (
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Confidence:</span>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={confidence}
                          onChange={e => setConfidence(parseInt(e.target.value))}
                          className="w-24 h-2 accent-indigo-500"
                        />
                        <span className="text-xs font-medium w-8">{confidence}%</span>
                      </div>
                      <button
                        onClick={() => handleCompleteRevision(item.id)}
                        className="px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white rounded-lg text-xs"
                      >
                        Done
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setReviewingId(item.id)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-xs"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Review
                    </button>
                  )}
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  Reviewed {item.timesReviewed} times
                  {item.lastReviewed && ` | Last: ${format(parseISO(item.lastReviewed), 'MMM d')}`}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {upcomingItems.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Upcoming ({upcomingItems.length})
          </h3>
          <div className="space-y-2">
            {upcomingItems.map(item => (
              <div key={item.id} className="p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{getTopicName(item.topicId)}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${STAGE_COLORS[item.stage]}`}>
                      {STAGE_LABELS[item.stage]}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">
                    Due: {format(parseISO(item.nextReview), 'MMM d, yyyy')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {masteredItems.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Mastered ({masteredItems.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {masteredItems.map(item => (
              <span key={item.id} className="px-3 py-1.5 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-sm rounded-full">
                {getTopicName(item.topicId)}
              </span>
            ))}
          </div>
        </div>
      )}

      {items.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-sm">No revisions scheduled. Add topics to start spaced repetition!</p>
        </div>
      )}
    </div>
  );
}
