/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type StudyMode = 'Learn' | 'Practice' | 'Explain' | 'Quiz Me' | 'Revise' | 'Voice Tutor';

export interface Subject {
  id: string;
  name: string;
  topics: Topic[];
  progress: number; // 0-100
  memory: string; // Summarized learning history for this subject
}

export interface Topic {
  id: string;
  name: string;
  completed: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  type?: 'text' | 'explanation' | 'quiz' | 'flashcard' | 'progress';
  data?: any; // Structured data for special cards
  timestamp: number;
}

export interface ChatSession {
  subjectId: string;
  mode: StudyMode;
  messages: Message[];
}

export interface UserProgress {
  subjects: Subject[];
  lastSubjectId?: string;
  streaks: number;
  lastActive: number;
}
