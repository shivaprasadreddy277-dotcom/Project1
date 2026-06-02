export type TopicStatus = 'not_started' | 'learning' | 'completed' | 'reviewing' | 'mastered';
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type RevisionStage = 'first' | 'second' | 'third' | 'fourth' | 'mastered';

export interface Topic {
  id: string;
  name: string;
  parentId: string | null;
  status: TopicStatus;
  difficulty: DifficultyLevel;
  notes: string;
  keyConcepts: string[];
  links: ResourceLink[];
  createdAt: string;
  updatedAt: string;
  studyHours: number;
  color: string;
}

export interface ResourceLink {
  id: string;
  title: string;
  url: string;
  type: 'article' | 'video' | 'book' | 'pdf' | 'course' | 'other';
}

export interface JournalEntry {
  id: string;
  date: string;
  topicId: string | null;
  hoursStudied: number;
  whatLearned: string;
  challenges: string;
  mood: 'great' | 'good' | 'okay' | 'struggling';
  createdAt: string;
}

export interface RevisionItem {
  id: string;
  topicId: string;
  stage: RevisionStage;
  lastReviewed: string | null;
  nextReview: string;
  timesReviewed: number;
  confidence: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
  condition: string;
}

export interface StudyStreak {
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: string | null;
}

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export interface StudyTask {
  id: string;
  title: string;
  description: string;
  topicId: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string | null;
  createdAt: string;
  completedAt: string | null;
}

export type ContentType = 'note' | 'flashcard' | 'link' | 'file';

export interface ContentItem {
  id: string;
  title: string;
  body: string;
  type: ContentType;
  topicId: string | null;
  tags: string[];
  url: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
