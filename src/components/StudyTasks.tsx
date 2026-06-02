'use client';

import { useState } from 'react';
import { Plus, Trash2, Circle, Clock, CheckCircle2, Flag, Calendar } from 'lucide-react';
import { StudyTask, TaskPriority } from '@/lib/types';
import { getTasks, saveTask, toggleTaskStatus, deleteTask, getTopics } from '@/lib/store';

function getInitialTasks(): StudyTask[] {
  if (typeof window === 'undefined') return [];
  return getTasks();
}

const priorityConfig: Record<TaskPriority, { label: string; color: string; bg: string }> = {
  low: { label: 'Low', color: 'text-gray-500', bg: 'bg-gray-100 dark:bg-gray-700' },
  medium: { label: 'Med', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-500/20' },
  high: { label: 'High', color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-500/20' },
  urgent: { label: 'Urgent', color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-500/20' },
};

const statusIcons = {
  todo: Circle,
  in_progress: Clock,
  completed: CheckCircle2,
};

export default function StudyTasks() {
  const [tasks, setTasks] = useState<StudyTask[]>(getInitialTasks);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [topicId, setTopicId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [filter, setFilter] = useState<'all' | 'todo' | 'in_progress' | 'completed'>('all');

  const topics = typeof window !== 'undefined' ? getTopics() : [];

  const handleAdd = () => {
    if (!title.trim()) return;
    saveTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      topicId: topicId || null,
      dueDate: dueDate || null,
    });
    setTasks(getTasks());
    setTitle('');
    setDescription('');
    setPriority('medium');
    setTopicId('');
    setDueDate('');
    setShowForm(false);
  };

  const handleToggle = (id: string) => {
    toggleTaskStatus(id);
    setTasks(getTasks());
  };

  const handleDelete = (id: string) => {
    deleteTask(id);
    setTasks(getTasks());
  };

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);
  const todoCount = tasks.filter(t => t.status === 'todo').length;
  const inProgressCount = tasks.filter(t => t.status === 'in_progress').length;
  const completedCount = tasks.filter(t => t.status === 'completed').length;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Study Tasks</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-2xl font-bold text-blue-500">{todoCount}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">To Do</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-2xl font-bold text-yellow-500">{inProgressCount}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">In Progress</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-2xl font-bold text-green-500">{completedCount}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Completed</p>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 mb-6 border border-gray-200 dark:border-gray-700">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="Task title..."
            className="w-full px-4 py-2 mb-3 border border-gray-200 dark:border-gray-700 rounded-lg
              bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            autoFocus
          />
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Description (optional)..."
            className="w-full px-4 py-2 mb-3 border border-gray-200 dark:border-gray-700 rounded-lg
              bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            rows={2}
          />
          <div className="flex flex-wrap gap-3 mb-3">
            <div>
              <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Priority</label>
              <div className="flex gap-1">
                {(Object.keys(priorityConfig) as TaskPriority[]).map(p => (
                  <button
                    key={p}
                    onClick={() => setPriority(p)}
                    className={`px-3 py-1 text-xs rounded-full transition-colors ${
                      priority === p
                        ? `${priorityConfig[p].bg} ${priorityConfig[p].color} font-medium ring-2 ring-offset-1 ring-current`
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                    }`}
                  >
                    {priorityConfig[p].label}
                  </button>
                ))}
              </div>
            </div>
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
            <div>
              <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="px-3 py-1.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg
                  bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleAdd} className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm rounded-lg">
              Add Task
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {(['all', 'todo', 'in_progress', 'completed'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs rounded-full transition-colors ${
              filter === f
                ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-medium'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {f === 'all' ? 'All' : f === 'in_progress' ? 'In Progress' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filteredTasks.length === 0 && (
          <div className="text-center py-12 text-gray-400 dark:text-gray-500">
            <Circle className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No tasks yet. Add your first study task!</p>
          </div>
        )}
        {filteredTasks.map(task => {
          const StatusIcon = statusIcons[task.status];
          const topicName = topics.find(t => t.id === task.topicId)?.name;
          const isOverdue = task.dueDate && task.dueDate < new Date().toISOString().split('T')[0] && task.status !== 'completed';
          return (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700
                transition-all hover:shadow-sm ${task.status === 'completed' ? 'opacity-60' : ''}`}
            >
              <button onClick={() => handleToggle(task.id)} className="flex-shrink-0">
                <StatusIcon className={`w-5 h-5 ${
                  task.status === 'completed' ? 'text-green-500' :
                  task.status === 'in_progress' ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600'
                }`} />
              </button>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                  {task.title}
                </p>
                {task.description && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">{task.description}</p>
                )}
                <div className="flex items-center gap-2 mt-1">
                  {topicName && (
                    <span className="text-xs px-2 py-0.5 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-full">
                      {topicName}
                    </span>
                  )}
                  {task.dueDate && (
                    <span className={`flex items-center gap-1 text-xs ${isOverdue ? 'text-red-500' : 'text-gray-400'}`}>
                      <Calendar className="w-3 h-3" />
                      {new Date(task.dueDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  )}
                </div>
              </div>
              <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${priorityConfig[task.priority].bg} ${priorityConfig[task.priority].color}`}>
                <Flag className="w-3 h-3" />
                {priorityConfig[task.priority].label}
              </span>
              <button
                onClick={() => handleDelete(task.id)}
                className="flex-shrink-0 p-1 text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
