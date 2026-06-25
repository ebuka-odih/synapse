/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Subject, Message } from "./types";

export const INITIAL_MESSAGES: Record<string, Message[]> = {
  "1": [
    {
      id: "m1",
      role: "model",
      content: "Welcome back to your Mathematics session! We were just about to dive into Algebra.",
      type: "text",
      timestamp: Date.now() - 100000
    },
    {
      id: "m2",
      role: "model",
      content: "Let's start with a quick explanation of Linear Equations.",
      type: "explanation",
      data: {
        concept: "Linear Equations",
        formula: "y = mx + b",
        simplified: "A linear equation is an equation for a straight line. Every value of x gives you a specific value of y.",
        example: "If you're paid $10/hour plus a $5 bonus, your pay is y = 10x + 5."
      },
      timestamp: Date.now() - 90000
    }
  ],
  "2": [
    {
      id: "p1",
      role: "model",
      content: "Hello! Ready to master Newton's Laws today?",
      type: "text",
      timestamp: Date.now() - 100000
    },
    {
      id: "p2",
      role: "model",
      content: "Check your understanding with this quick quiz.",
      type: "quiz",
      data: {
        question: "Which of Newton's laws is known as the Law of Inertia?",
        options: ["First Law", "Second Law", "Third Law", "Fourth Law"],
        answerIndex: 0,
        explanation: "Newton's First Law states that an object at rest stays at rest unless acted upon by a force."
      },
      timestamp: Date.now() - 80000
    }
  ]
};

export const INITIAL_SUBJECTS: Subject[] = [
  {
    id: "1",
    name: "Mathematics",
    topics: [
      { id: "1-1", name: "Algebra", completed: false },
      { id: "1-2", name: "Calculus", completed: false },
      { id: "1-3", name: "Trigonometry", completed: false }
    ],
    progress: 0,
    memory: "Student is just starting. Prefers visual examples."
  },
  {
    id: "2",
    name: "Physics",
    topics: [
      { id: "2-1", name: "Motion", completed: false },
      { id: "2-2", name: "Electricity", completed: false },
      { id: "2-3", name: "Thermodynamics", completed: false }
    ],
    progress: 0,
    memory: "Interested in practical applications of physics."
  },
  {
    id: "3",
    name: "English",
    topics: [
      { id: "3-1", name: "Essay Writing", completed: false },
      { id: "3-2", name: "Grammar", completed: false }
    ],
    progress: 0,
    memory: ""
  },
  {
    id: "4",
    name: "AI Engineering",
    topics: [
      { id: "4-1", name: "Agents", completed: false },
      { id: "4-2", name: "Embeddings", completed: false },
      { id: "4-3", name: "LLMs", completed: false }
    ],
    progress: 0,
    memory: ""
  }
];
