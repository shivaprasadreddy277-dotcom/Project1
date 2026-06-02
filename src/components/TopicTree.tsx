'use client';

import { useState, useCallback } from 'react';
import { ChevronRight, ChevronDown, Plus, Trash2, Edit2, Check, X, TreePine } from 'lucide-react';
import { Topic, TopicStatus } from '@/lib/types';
import { getTopics, saveTopic, deleteTopic } from '@/lib/store';

const STATUS_COLORS: Record<TopicStatus, string> = {
  not_started: 'bg-gray-400',
  learning: 'bg-blue-500',
  completed: 'bg-green-500',
  reviewing: 'bg-yellow-500',
  mastered: 'bg-purple-500',
};

const STATUS_LABELS: Record<TopicStatus, string> = {
  not_started: 'Not Started',
  learning: 'Learning',
  completed: 'Completed',
  reviewing: 'Reviewing',
  mastered: 'Mastered',
};

interface TopicNodeProps {
  topic: Topic;
  topics: Topic[];
  level: number;
  onUpdate: () => void;
  onSelect: (topic: Topic) => void;
  selectedId: string | null;
}

function TopicNode({ topic, topics, level, onUpdate, onSelect, selectedId }: TopicNodeProps) {
  const [expanded, setExpanded] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(topic.name);
  const [adding, setAdding] = useState(false);
  const [newChildName, setNewChildName] = useState('');

  const children = topics.filter(t => t.parentId === topic.id);
  const hasChildren = children.length > 0;

  const handleSaveEdit = () => {
    if (editName.trim()) {
      saveTopic({ ...topic, name: editName.trim() });
      onUpdate();
    }
    setEditing(false);
  };

  const handleAddChild = () => {
    if (newChildName.trim()) {
      saveTopic({ name: newChildName.trim(), parentId: topic.id });
      setNewChildName('');
      setAdding(false);
      setExpanded(true);
      onUpdate();
    }
  };

  const handleDelete = () => {
    deleteTopic(topic.id);
    onUpdate();
  };

  return (
    <div className="select-none">
      <div
        className={`group flex items-center gap-1 py-1.5 px-2 rounded-lg cursor-pointer transition-colors
          ${selectedId === topic.id ? 'bg-indigo-50 dark:bg-indigo-500/10' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}
        style={{ paddingLeft: `${level * 20 + 8}px` }}
      >
        <button
          onClick={() => setExpanded(!expanded)}
          className="p-0.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          {hasChildren ? (
            expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
          ) : (
            <div className="w-4 h-4" />
          )}
        </button>

        <div className={`w-2.5 h-2.5 rounded-full ${STATUS_COLORS[topic.status]}`} />

        {editing ? (
          <div className="flex items-center gap-1 flex-1">
            <input
              type="text"
              value={editName}
              onChange={e => setEditName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSaveEdit()}
              className="flex-1 px-2 py-0.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded"
              autoFocus
            />
            <button onClick={handleSaveEdit} className="p-0.5 text-green-500"><Check className="w-4 h-4" /></button>
            <button onClick={() => setEditing(false)} className="p-0.5 text-red-500"><X className="w-4 h-4" /></button>
          </div>
        ) : (
          <>
            <span
              className="flex-1 text-sm text-gray-700 dark:text-gray-300 truncate"
              onClick={() => onSelect(topic)}
            >
              {topic.name}
            </span>
            <span className="text-xs text-gray-400 dark:text-gray-500 mr-2">
              {STATUS_LABELS[topic.status]}
            </span>
            <div className="hidden group-hover:flex items-center gap-0.5">
              <button onClick={() => setAdding(true)} className="p-1 text-gray-400 hover:text-indigo-500"><Plus className="w-3.5 h-3.5" /></button>
              <button onClick={() => { setEditing(true); setEditName(topic.name); }} className="p-1 text-gray-400 hover:text-blue-500"><Edit2 className="w-3.5 h-3.5" /></button>
              <button onClick={handleDelete} className="p-1 text-gray-400 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </>
        )}
      </div>

      {adding && (
        <div className="flex items-center gap-2 py-1" style={{ paddingLeft: `${(level + 1) * 20 + 28}px` }}>
          <input
            type="text"
            value={newChildName}
            onChange={e => setNewChildName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAddChild()}
            placeholder="Subtopic name..."
            className="flex-1 px-2 py-1 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded"
            autoFocus
          />
          <button onClick={handleAddChild} className="p-1 text-green-500"><Check className="w-4 h-4" /></button>
          <button onClick={() => setAdding(false)} className="p-1 text-red-500"><X className="w-4 h-4" /></button>
        </div>
      )}

      {expanded && children.map(child => (
        <TopicNode
          key={child.id}
          topic={child}
          topics={topics}
          level={level + 1}
          onUpdate={onUpdate}
          onSelect={onSelect}
          selectedId={selectedId}
        />
      ))}
    </div>
  );
}

export default function TopicTree({ onSelect, selectedId }: { onSelect: (topic: Topic) => void; selectedId: string | null }) {
  const [topics, setTopics] = useState<Topic[]>(() => {
    if (typeof window === 'undefined') return [];
    return getTopics();
  });
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');

  const loadTopics = useCallback(() => setTopics(getTopics()), []);

  const rootTopics = topics.filter(t => t.parentId === null);

  const handleAdd = () => {
    if (newName.trim()) {
      saveTopic({ name: newName.trim(), parentId: null });
      setNewName('');
      setAdding(false);
      loadTopics();
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Learning Tree</h2>
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Topic
        </button>
      </div>

      {adding && (
        <div className="flex items-center gap-2 mb-3">
          <input
            type="text"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="New topic name..."
            className="flex-1 px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg"
            autoFocus
          />
          <button onClick={handleAdd} className="p-2 text-green-500"><Check className="w-5 h-5" /></button>
          <button onClick={() => setAdding(false)} className="p-2 text-red-500"><X className="w-5 h-5" /></button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {rootTopics.length === 0 ? (
          <div className="text-center py-12 text-gray-400 dark:text-gray-500">
            <TreePine className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No topics yet. Add your first topic to start learning!</p>
          </div>
        ) : (
          rootTopics.map(topic => (
            <TopicNode
              key={topic.id}
              topic={topic}
              topics={topics}
              level={0}
              onUpdate={loadTopics}
              onSelect={onSelect}
              selectedId={selectedId}
            />
          ))
        )}
      </div>
    </div>
  );
}
