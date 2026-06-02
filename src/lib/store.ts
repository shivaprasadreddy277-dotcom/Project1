'use client';

import { Topic, JournalEntry, RevisionItem, Achievement, StudyStreak } from './types';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEYS = {
  TOPICS: 'sb_topics',
  JOURNAL: 'sb_journal',
  REVISIONS: 'sb_revisions',
  ACHIEVEMENTS: 'sb_achievements',
  STREAK: 'sb_streak',
} as const;

function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

const TOPIC_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316',
  '#eab308', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6',
];

export function getTopics(): Topic[] {
  return getFromStorage<Topic[]>(STORAGE_KEYS.TOPICS, []);
}

export function saveTopic(topic: Partial<Topic> & { name: string; parentId: string | null }): Topic {
  const topics = getTopics();
  const existing = topics.find(t => t.id === topic.id);

  if (existing) {
    const updated = { ...existing, ...topic, updatedAt: new Date().toISOString() };
    const newTopics = topics.map(t => t.id === updated.id ? updated : t);
    setToStorage(STORAGE_KEYS.TOPICS, newTopics);
    return updated;
  }

  const newTopic: Topic = {
    id: uuidv4(),
    name: topic.name,
    parentId: topic.parentId,
    status: topic.status || 'not_started',
    difficulty: topic.difficulty || 'beginner',
    notes: topic.notes || '',
    keyConcepts: topic.keyConcepts || [],
    links: topic.links || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studyHours: 0,
    color: TOPIC_COLORS[topics.length % TOPIC_COLORS.length],
  };

  setToStorage(STORAGE_KEYS.TOPICS, [...topics, newTopic]);
  return newTopic;
}

export function deleteTopic(id: string): void {
  const topics = getTopics();
  const childIds = getChildTopicIds(id, topics);
  const idsToDelete = new Set([id, ...childIds]);
  setToStorage(STORAGE_KEYS.TOPICS, topics.filter(t => !idsToDelete.has(t.id)));
}

function getChildTopicIds(parentId: string, topics: Topic[]): string[] {
  const children = topics.filter(t => t.parentId === parentId);
  return children.flatMap(c => [c.id, ...getChildTopicIds(c.id, topics)]);
}

export function getJournalEntries(): JournalEntry[] {
  return getFromStorage<JournalEntry[]>(STORAGE_KEYS.JOURNAL, []);
}

export function saveJournalEntry(entry: Partial<JournalEntry>): JournalEntry {
  const entries = getJournalEntries();
  const newEntry: JournalEntry = {
    id: entry.id || uuidv4(),
    date: entry.date || new Date().toISOString().split('T')[0],
    topicId: entry.topicId || null,
    hoursStudied: entry.hoursStudied || 0,
    whatLearned: entry.whatLearned || '',
    challenges: entry.challenges || '',
    mood: entry.mood || 'good',
    createdAt: entry.createdAt || new Date().toISOString(),
  };

  const existingIdx = entries.findIndex(e => e.id === newEntry.id);
  if (existingIdx >= 0) {
    entries[existingIdx] = newEntry;
  } else {
    entries.push(newEntry);
  }

  setToStorage(STORAGE_KEYS.JOURNAL, entries);
  return newEntry;
}

export function getRevisionItems(): RevisionItem[] {
  return getFromStorage<RevisionItem[]>(STORAGE_KEYS.REVISIONS, []);
}

export function saveRevisionItem(item: Partial<RevisionItem> & { topicId: string }): RevisionItem {
  const items = getRevisionItems();
  const existing = items.find(i => i.id === item.id);

  if (existing) {
    const updated = { ...existing, ...item };
    setToStorage(STORAGE_KEYS.REVISIONS, items.map(i => i.id === updated.id ? updated : i));
    return updated;
  }

  const newItem: RevisionItem = {
    id: uuidv4(),
    topicId: item.topicId,
    stage: item.stage || 'first',
    lastReviewed: item.lastReviewed || null,
    nextReview: item.nextReview || new Date().toISOString().split('T')[0],
    timesReviewed: 0,
    confidence: 0,
  };

  setToStorage(STORAGE_KEYS.REVISIONS, [...items, newItem]);
  return newItem;
}

export function completeRevision(id: string, confidence: number): void {
  const items = getRevisionItems();
  const item = items.find(i => i.id === id);
  if (!item) return;

  const stages: Array<'first' | 'second' | 'third' | 'fourth' | 'mastered'> = ['first', 'second', 'third', 'fourth', 'mastered'];
  const currentIdx = stages.indexOf(item.stage);
  const intervals = [1, 3, 7, 14, 30];

  const nextStage = confidence >= 80 && currentIdx < stages.length - 1
    ? stages[currentIdx + 1]
    : item.stage;

  const daysUntilNext = intervals[Math.min(currentIdx + (confidence >= 80 ? 1 : 0), intervals.length - 1)];
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + daysUntilNext);

  const updated: RevisionItem = {
    ...item,
    stage: nextStage,
    lastReviewed: new Date().toISOString().split('T')[0],
    nextReview: nextDate.toISOString().split('T')[0],
    timesReviewed: item.timesReviewed + 1,
    confidence,
  };

  setToStorage(STORAGE_KEYS.REVISIONS, items.map(i => i.id === id ? updated : i));
}

export function getAchievements(): Achievement[] {
  return getFromStorage<Achievement[]>(STORAGE_KEYS.ACHIEVEMENTS, DEFAULT_ACHIEVEMENTS);
}

export function checkAndUnlockAchievements(): Achievement[] {
  const achievements = getAchievements();
  const topics = getTopics();
  const entries = getJournalEntries();
  const streak = getStudyStreak();

  const checks: Record<string, boolean> = {
    first_topic: topics.length >= 1,
    five_topics: topics.length >= 5,
    ten_topics: topics.length >= 10,
    first_entry: entries.length >= 1,
    week_streak: streak.currentStreak >= 7,
    month_streak: streak.currentStreak >= 30,
    first_complete: topics.some(t => t.status === 'completed'),
    ten_hours: entries.reduce((sum, e) => sum + e.hoursStudied, 0) >= 10,
    fifty_hours: entries.reduce((sum, e) => sum + e.hoursStudied, 0) >= 50,
    master_topic: topics.some(t => t.status === 'mastered'),
  };

  const updated = achievements.map(a => {
    if (!a.unlockedAt && checks[a.id]) {
      return { ...a, unlockedAt: new Date().toISOString() };
    }
    return a;
  });

  setToStorage(STORAGE_KEYS.ACHIEVEMENTS, updated);
  return updated;
}

export function getStudyStreak(): StudyStreak {
  return getFromStorage<StudyStreak>(STORAGE_KEYS.STREAK, {
    currentStreak: 0,
    longestStreak: 0,
    lastStudyDate: null,
  });
}

export function updateStudyStreak(): StudyStreak {
  const streak = getStudyStreak();
  const today = new Date().toISOString().split('T')[0];

  if (streak.lastStudyDate === today) return streak;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  let newStreak: StudyStreak;
  if (streak.lastStudyDate === yesterdayStr) {
    const current = streak.currentStreak + 1;
    newStreak = {
      currentStreak: current,
      longestStreak: Math.max(current, streak.longestStreak),
      lastStudyDate: today,
    };
  } else {
    newStreak = {
      currentStreak: 1,
      longestStreak: Math.max(1, streak.longestStreak),
      lastStudyDate: today,
    };
  }

  setToStorage(STORAGE_KEYS.STREAK, newStreak);
  return newStreak;
}

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: 'first_topic', name: 'Explorer', description: 'Create your first topic', icon: '🌱', unlockedAt: null, condition: 'Create 1 topic' },
  { id: 'five_topics', name: 'Curious Mind', description: 'Create 5 topics', icon: '🧠', unlockedAt: null, condition: 'Create 5 topics' },
  { id: 'ten_topics', name: 'Knowledge Seeker', description: 'Create 10 topics', icon: '📚', unlockedAt: null, condition: 'Create 10 topics' },
  { id: 'first_entry', name: 'Journal Keeper', description: 'Write your first journal entry', icon: '📝', unlockedAt: null, condition: 'Write 1 journal entry' },
  { id: 'week_streak', name: 'Consistent', description: 'Study for 7 days in a row', icon: '🔥', unlockedAt: null, condition: '7-day streak' },
  { id: 'month_streak', name: 'Dedicated', description: 'Study for 30 days in a row', icon: '💎', unlockedAt: null, condition: '30-day streak' },
  { id: 'first_complete', name: 'Achiever', description: 'Complete your first topic', icon: '🏆', unlockedAt: null, condition: 'Complete 1 topic' },
  { id: 'ten_hours', name: 'Time Investor', description: 'Log 10 hours of study', icon: '⏰', unlockedAt: null, condition: 'Log 10 hours' },
  { id: 'fifty_hours', name: 'Scholar', description: 'Log 50 hours of study', icon: '🎓', unlockedAt: null, condition: 'Log 50 hours' },
  { id: 'master_topic', name: 'Master', description: 'Master a topic', icon: '👑', unlockedAt: null, condition: 'Master 1 topic' },
];
