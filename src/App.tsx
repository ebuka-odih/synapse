/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { TutorChat } from "./components/TutorChat";
import { SubjectDashboard } from "./components/SubjectDashboard";
import { Subject, StudyMode, Message, UserProgress } from "./types";
import { INITIAL_SUBJECTS, INITIAL_MESSAGES } from "./data";
import { Menu, X } from "lucide-react";

export default function App() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [activeSubjectId, setActiveSubjectId] = useState<string | undefined>();
  const [view, setView] = useState<"dashboard" | "chat">("dashboard");
  const [studyMode, setStudyMode] = useState<StudyMode>("Learn");
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Persistence
  useEffect(() => {
    const saved = localStorage.getItem("lumina_progress");
    const savedMessages = localStorage.getItem("lumina_messages");
    
    if (saved) {
      const parsed: UserProgress = JSON.parse(saved);
      setSubjects(parsed.subjects);
      setActiveSubjectId(parsed.lastSubjectId || parsed.subjects[0]?.id);
    } else {
      setSubjects(INITIAL_SUBJECTS);
      setActiveSubjectId(INITIAL_SUBJECTS[0].id);
    }

    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      setMessages(INITIAL_MESSAGES);
    }
  }, []);

  useEffect(() => {
    if (subjects.length > 0) {
      const progress: UserProgress = {
        subjects,
        lastSubjectId: activeSubjectId,
        streaks: 0,
        lastActive: Date.now()
      };
      localStorage.setItem("lumina_progress", JSON.stringify(progress));
    }
    if (Object.keys(messages).length > 0) {
      localStorage.setItem("lumina_messages", JSON.stringify(messages));
    }
  }, [subjects, activeSubjectId, messages]);

  const activeSubject = subjects.find(s => s.id === activeSubjectId);

  const handleSendMessage = async (content: string) => {
    if (!activeSubjectId) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: Date.now()
    };

    const updatedMessages = [...(messages[activeSubjectId] || []), userMessage];
    setMessages(prev => ({
      ...prev,
      [activeSubjectId]: updatedMessages
    }));

    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages,
          subject: activeSubject,
          mode: studyMode,
          memory: activeSubject?.memory
        })
      });

      const data = await response.json();
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "model",
        content: data.content,
        type: data.type,
        data: data.data,
        timestamp: Date.now()
      };

      setMessages(prev => ({
        ...prev,
        [activeSubjectId]: [...updatedMessages, botMessage]
      }));

      // Speak if voice enabled
      if (voiceEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(data.content);
        window.speechSynthesis.speak(utterance);
      }

      // Update memory/progress if AI provided it
      if (data.type === "progress") {
        setSubjects(prev => prev.map(s => {
          if (s.id === activeSubjectId) {
            return {
              ...s,
              progress: Math.min(s.progress + 5, 100), // Simple progress increment
              memory: `${s.memory}\nRecently focused on: ${data.data.weakAreas.join(", ")}`
            };
          }
          return s;
        }));
      }

    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <Sidebar 
          subjects={subjects} 
          activeSubjectId={activeSubjectId} 
          onSelectSubject={(id) => {
            setActiveSubjectId(id);
            setView("dashboard");
            setSidebarOpen(false);
          }}
          onAddSubject={() => {
            const name = prompt("Enter subject name:");
            if (name) {
              const newSubject: Subject = {
                id: Date.now().toString(),
                name,
                topics: [],
                progress: 0,
                memory: ""
              };
              setSubjects([...subjects, newSubject]);
              setActiveSubjectId(newSubject.id);
            }
          }}
        />
      </div>

      <main className="flex-1 flex flex-col relative h-full overflow-hidden">
        {/* Mobile Header Toggle */}
        <div className="lg:hidden h-14 border-b border-zinc-800 bg-zinc-950 flex items-center px-4 shrink-0">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-zinc-400 hover:text-zinc-100"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="ml-4 text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <div className="w-4 h-4 bg-indigo-500 rounded-sm"></div>
            Synapse AI
          </h1>
        </div>

        {activeSubject ? (
          view === "dashboard" ? (
            <SubjectDashboard 
              subject={activeSubject} 
              onStartLesson={() => setView("chat")} 
            />
          ) : (
            <TutorChat 
              subject={activeSubject}
              mode={studyMode}
              messages={messages[activeSubject.id] || []}
              onSendMessage={handleSendMessage}
              onModeChange={setStudyMode}
              voiceEnabled={voiceEnabled}
              onToggleVoice={() => setVoiceEnabled(!voiceEnabled)}
            />
          )
        ) : (
          <div className="flex-1 flex items-center justify-center text-zinc-500">
            Select a subject to start learning
          </div>
        )}
      </main>
    </div>
  );
}

