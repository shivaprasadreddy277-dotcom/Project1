'use client';

import { useState } from 'react';
import { Plus, Trash2, FileText, Link2, CreditCard, FolderOpen, Search, Tag, ExternalLink } from 'lucide-react';
import { ContentItem, ContentType } from '@/lib/types';
import { getContentItems, saveContentItem, deleteContentItem, getTopics } from '@/lib/store';

function getInitialContent(): ContentItem[] {
  if (typeof window === 'undefined') return [];
  return getContentItems();
}

const typeConfig: Record<ContentType, { label: string; icon: typeof FileText; color: string }> = {
  note: { label: 'Note', icon: FileText, color: 'text-blue-500' },
  flashcard: { label: 'Flashcard', icon: CreditCard, color: 'text-purple-500' },
  link: { label: 'Link', icon: Link2, color: 'text-green-500' },
  file: { label: 'File', icon: FolderOpen, color: 'text-orange-500' },
};

export default function ContentLibrary() {
  const [items, setItems] = useState<ContentItem[]>(getInitialContent);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [type, setType] = useState<ContentType>('note');
  const [topicId, setTopicId] = useState('');
  const [url, setUrl] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<ContentType | 'all'>('all');

  const topics = typeof window !== 'undefined' ? getTopics() : [];

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleSave = () => {
    if (!title.trim()) return;
    saveContentItem({
      title: title.trim(),
      body: body.trim(),
      type,
      topicId: topicId || null,
      url: url.trim() || null,
      tags,
    });
    setItems(getContentItems());
    setTitle('');
    setBody('');
    setType('note');
    setTopicId('');
    setUrl('');
    setTags([]);
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    deleteContentItem(id);
    setItems(getContentItems());
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = !search ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.body.toLowerCase().includes(search.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesType = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Content Library</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Content
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 mb-6 border border-gray-200 dark:border-gray-700">
          <div className="flex gap-2 mb-3">
            {(Object.keys(typeConfig) as ContentType[]).map(t => {
              const config = typeConfig[t];
              const Icon = config.icon;
              return (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full transition-colors ${
                    type === t
                      ? `bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-medium`
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {config.label}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Title..."
            className="w-full px-4 py-2 mb-3 border border-gray-200 dark:border-gray-700 rounded-lg
              bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            autoFocus
          />

          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder={type === 'flashcard' ? 'Front of card / Question...' : type === 'note' ? 'Your notes...' : 'Description...'}
            className="w-full px-4 py-2 mb-3 border border-gray-200 dark:border-gray-700 rounded-lg
              bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            rows={3}
          />

          {(type === 'link' || type === 'file') && (
            <input
              type="url"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="URL..."
              className="w-full px-4 py-2 mb-3 border border-gray-200 dark:border-gray-700 rounded-lg
                bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          )}

          <div className="flex flex-wrap gap-3 mb-3">
            <div>
              <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Topic</label>
              <select
                value={topicId}
                onChange={e => setTopicId(e.target.value)}
                className="px-3 py-1.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg
                  bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300"
              >
                <option value="">No topic</option>
                {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Tags</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  placeholder="Add tag..."
                  className="flex-1 px-3 py-1.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg
                    bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300"
                />
                <button onClick={handleAddTag} className="px-3 py-1.5 text-xs bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200">
                  Add
                </button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-full">
                      {tag}
                      <button onClick={() => setTags(tags.filter(t => t !== tag))} className="hover:text-red-500">&times;</button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={handleSave} className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm rounded-lg">
              Save
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search content..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg
              bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-2 text-xs rounded-lg transition-colors ${
              filterType === 'all' ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
            }`}
          >
            All
          </button>
          {(Object.keys(typeConfig) as ContentType[]).map(t => {
            const Icon = typeConfig[t].icon;
            return (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-3 py-2 text-xs rounded-lg transition-colors flex items-center gap-1 ${
                  filterType === t ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12 text-gray-400 dark:text-gray-500">
          <FolderOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No content yet. Add notes, flashcards, or links!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredItems.map(item => {
            const config = typeConfig[item.type];
            const Icon = config.icon;
            const topicName = topics.find(t => t.id === item.topicId)?.name;
            return (
              <div key={item.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${config.color}`} />
                    <h4 className="font-medium text-sm text-gray-900 dark:text-white truncate">{item.title}</h4>
                  </div>
                  <button onClick={() => handleDelete(item.id)} className="p-1 text-gray-300 hover:text-red-500 transition-colors flex-shrink-0">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                {item.body && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">{item.body}</p>
                )}
                {item.url && (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-600 mb-2">
                    <ExternalLink className="w-3 h-3" />
                    Open link
                  </a>
                )}
                <div className="flex items-center gap-2 flex-wrap">
                  {topicName && (
                    <span className="text-xs px-2 py-0.5 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-full">
                      {topicName}
                    </span>
                  )}
                  {item.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-0.5 text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 rounded-full">
                      <Tag className="w-2.5 h-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
