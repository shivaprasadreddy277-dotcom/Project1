'use client';

import { useState } from 'react';
import { Topic, TopicStatus, DifficultyLevel, ResourceLink } from '@/lib/types';
import { saveTopic } from '@/lib/store';
import { Clock, BookOpen, Link as LinkIcon, Plus, X, ExternalLink } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const STATUSES: { value: TopicStatus; label: string }[] = [
  { value: 'not_started', label: 'Not Started' },
  { value: 'learning', label: 'Learning' },
  { value: 'completed', label: 'Completed' },
  { value: 'reviewing', label: 'Reviewing' },
  { value: 'mastered', label: 'Mastered' },
];

const DIFFICULTIES: { value: DifficultyLevel; label: string }[] = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'expert', label: 'Expert' },
];

interface Props {
  topic: Topic;
  onUpdate: () => void;
}

export default function TopicDashboard({ topic, onUpdate }: Props) {
  const [notes, setNotes] = useState(topic.notes);
  const [newConcept, setNewConcept] = useState('');
  const [addingLink, setAddingLink] = useState(false);
  const [linkForm, setLinkForm] = useState({ title: '', url: '', type: 'article' as ResourceLink['type'] });

  const handleStatusChange = (status: TopicStatus) => {
    saveTopic({ ...topic, status });
    onUpdate();
  };

  const handleDifficultyChange = (difficulty: DifficultyLevel) => {
    saveTopic({ ...topic, difficulty });
    onUpdate();
  };

  const handleNotesBlur = () => {
    if (notes !== topic.notes) {
      saveTopic({ ...topic, notes });
      onUpdate();
    }
  };

  const handleAddConcept = () => {
    if (newConcept.trim()) {
      saveTopic({ ...topic, keyConcepts: [...topic.keyConcepts, newConcept.trim()] });
      setNewConcept('');
      onUpdate();
    }
  };

  const handleRemoveConcept = (idx: number) => {
    const updated = topic.keyConcepts.filter((_, i) => i !== idx);
    saveTopic({ ...topic, keyConcepts: updated });
    onUpdate();
  };

  const handleAddLink = () => {
    if (linkForm.title && linkForm.url) {
      const newLink: ResourceLink = { id: uuidv4(), ...linkForm };
      saveTopic({ ...topic, links: [...topic.links, newLink] });
      setLinkForm({ title: '', url: '', type: 'article' });
      setAddingLink(false);
      onUpdate();
    }
  };

  const handleRemoveLink = (id: string) => {
    saveTopic({ ...topic, links: topic.links.filter(l => l.id !== id) });
    onUpdate();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{topic.name}</h2>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span>{topic.studyHours}h studied</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
          <div className="flex flex-wrap gap-2">
            {STATUSES.map(s => (
              <button
                key={s.value}
                onClick={() => handleStatusChange(s.value)}
                className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors
                  ${topic.status === s.value
                    ? 'bg-indigo-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Difficulty</label>
          <div className="flex flex-wrap gap-2">
            {DIFFICULTIES.map(d => (
              <button
                key={d.value}
                onClick={() => handleDifficultyChange(d.value)}
                className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors
                  ${topic.difficulty === d.value
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <BookOpen className="w-4 h-4 inline mr-1" /> Notes
        </label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          onBlur={handleNotesBlur}
          placeholder="Write your notes here..."
          className="w-full h-32 px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg resize-y
            text-gray-900 dark:text-gray-100 placeholder:text-gray-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Key Concepts</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {topic.keyConcepts.map((concept, idx) => (
            <span
              key={idx}
              className="flex items-center gap-1 px-2.5 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs rounded-full"
            >
              {concept}
              <button onClick={() => handleRemoveConcept(idx)} className="hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newConcept}
            onChange={e => setNewConcept(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAddConcept()}
            placeholder="Add a concept..."
            className="flex-1 px-3 py-1.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg"
          />
          <button onClick={handleAddConcept} className="px-3 py-1.5 text-sm bg-indigo-500 text-white rounded-lg hover:bg-indigo-600">
            Add
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            <LinkIcon className="w-4 h-4 inline mr-1" /> Resources
          </label>
          <button
            onClick={() => setAddingLink(true)}
            className="flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-600"
          >
            <Plus className="w-3.5 h-3.5" /> Add Link
          </button>
        </div>

        {addingLink && (
          <div className="p-3 mb-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700 space-y-2">
            <input
              type="text"
              value={linkForm.title}
              onChange={e => setLinkForm({ ...linkForm, title: e.target.value })}
              placeholder="Title"
              className="w-full px-3 py-1.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded"
            />
            <input
              type="url"
              value={linkForm.url}
              onChange={e => setLinkForm({ ...linkForm, url: e.target.value })}
              placeholder="https://..."
              className="w-full px-3 py-1.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded"
            />
            <div className="flex items-center gap-2">
              <select
                value={linkForm.type}
                onChange={e => setLinkForm({ ...linkForm, type: e.target.value as ResourceLink['type'] })}
                className="px-2 py-1.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded"
              >
                <option value="article">Article</option>
                <option value="video">Video</option>
                <option value="book">Book</option>
                <option value="pdf">PDF</option>
                <option value="course">Course</option>
                <option value="other">Other</option>
              </select>
              <button onClick={handleAddLink} className="px-3 py-1.5 text-sm bg-green-500 text-white rounded hover:bg-green-600">Save</button>
              <button onClick={() => setAddingLink(false)} className="px-3 py-1.5 text-sm bg-gray-200 dark:bg-gray-700 rounded">Cancel</button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {topic.links.map(link => (
            <div key={link.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-xs bg-gray-200 dark:bg-gray-700 rounded capitalize">{link.type}</span>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-500 hover:underline flex items-center gap-1">
                  {link.title} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <button onClick={() => handleRemoveLink(link.id)} className="p-1 text-gray-400 hover:text-red-500">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          {topic.links.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-3">No resources added yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
