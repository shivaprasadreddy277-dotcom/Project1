'use client';

import { useState } from 'react';
import TopicTree from '@/components/TopicTree';
import TopicDashboard from '@/components/TopicDashboard';
import { Topic } from '@/lib/types';
import { getTopics } from '@/lib/store';

export default function TopicsPage() {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSelect = (topic: Topic) => {
    setSelectedTopic(topic);
  };

  const handleUpdate = () => {
    setRefreshKey(k => k + 1);
    if (selectedTopic) {
      const topics = getTopics();
      const updated = topics.find(t => t.id === selectedTopic.id);
      setSelectedTopic(updated || null);
    }
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-48px)]">
      <div className="w-96 flex-shrink-0 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 overflow-hidden">
        <TopicTree
          key={refreshKey}
          onSelect={handleSelect}
          selectedId={selectedTopic?.id || null}
        />
      </div>
      <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 overflow-y-auto">
        {selectedTopic ? (
          <TopicDashboard topic={selectedTopic} onUpdate={handleUpdate} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
            <div className="text-center">
              <p className="text-lg mb-2">Select a topic to view details</p>
              <p className="text-sm">Or create a new topic from the tree on the left</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
