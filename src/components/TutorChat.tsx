/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mic, 
  Send, 
  Paperclip, 
  Volume2, 
  VolumeX, 
  Sparkles,
  Bot,
  User,
  Plus
} from "lucide-react";
import { Message, StudyMode, Subject } from "../types";
import { LearningCard } from "./LearningCard";

interface TutorChatProps {
  subject: Subject;
  mode: StudyMode;
  messages: Message[];
  onSendMessage: (content: string) => void;
  onModeChange: (mode: StudyMode) => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
}

export function TutorChat({ 
  subject, 
  mode, 
  messages, 
  onSendMessage, 
  onModeChange,
  voiceEnabled,
  onToggleVoice
}: TutorChatProps) {
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const modes: StudyMode[] = ["Learn", "Practice", "Explain", "Quiz Me", "Revise", "Voice Tutor"];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput("");
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Voice recognition not supported in this browser.");
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsRecording(true);
    recognition.onend = () => setIsRecording(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.start();
  };

  return (
    <div className="flex-1 flex flex-col bg-zinc-900 h-full relative overflow-hidden">
      {/* Header */}
      <header className="min-h-16 border-b border-zinc-800 flex flex-col md:flex-row md:items-center justify-between px-4 py-3 md:px-6 bg-zinc-950/50 backdrop-blur-md z-10 gap-4">
        <div>
          <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">
            {subject.name} &bull; {subject.topics.find(t => !t.completed)?.name || "Mastery"}
          </span>
          <h2 className="text-sm font-semibold text-zinc-100">AI Tutoring Session</h2>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          {modes.slice(0, 4).map((m) => (
            <button
              key={m}
              onClick={() => onModeChange(m)}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] md:text-xs font-medium transition-all border ${
                mode === m 
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-lg" 
                  : "bg-transparent border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800"
              }`}
            >
              {m}
            </button>
          ))}
          <div className="w-px h-4 bg-zinc-800 mx-1 shrink-0" />
          <button 
            onClick={onToggleVoice}
            className={`p-2 rounded-lg transition-colors shrink-0 ${voiceEnabled ? "text-emerald-400 bg-emerald-400/10" : "text-zinc-500 hover:bg-zinc-800"}`}
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-4 border border-indigo-500/20">
                <Sparkles className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-zinc-100 font-bold mb-2">Ready to {mode.toLowerCase()}?</h3>
              <p className="text-zinc-500 text-sm max-w-xs">
                Ask Lumina anything about {subject.name} to begin your learning session.
              </p>
            </div>
          )}
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${message.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                message.role === "user" ? "bg-zinc-800 text-zinc-400" : "bg-indigo-600 text-white"
              }`}>
                {message.role === "user" ? "Me" : "AI"}
              </div>
              
              <div className={`max-w-[80%] ${message.role === "user" ? "text-right" : ""}`}>
                {message.role === "model" ? (
                  <LearningCard 
                    type={message.type || "text"} 
                    data={message.data} 
                    content={message.content} 
                  />
                ) : (
                  <div className="bg-zinc-800/50 p-4 rounded-2xl rounded-tr-none border border-zinc-700 text-zinc-200 text-sm shadow-sm">
                    {message.content}
                  </div>
                )}
                <div className="mt-1 text-[10px] text-zinc-600 font-medium tracking-wider">
                  {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input */}
      <footer className="p-3 md:p-4 bg-zinc-950 border-t border-zinc-800">
        <form 
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl p-2 shadow-inner focus-within:border-indigo-500/30 transition-colors"
        >
          <div className="flex items-center w-full flex-1">
            <button type="button" className="p-2 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors">
              <Plus className="w-5 h-5" />
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask anything...`}
              className="flex-1 bg-transparent border-none outline-none text-sm px-2 text-zinc-200 placeholder:text-zinc-600"
            />
          </div>
          <div className="flex gap-2 items-center w-full sm:w-auto px-2 border-t sm:border-t-0 border-zinc-800 pt-2 sm:pt-0">
            <div 
              onClick={handleVoiceInput}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-zinc-800 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-zinc-700 transition-colors border border-zinc-700 group"
            >
              <span className="text-[11px] text-zinc-400 font-medium group-hover:text-zinc-200 whitespace-nowrap">Voice: {isRecording ? "Listening..." : "Auto"}</span>
              <div className={`w-2 h-2 rounded-full ${isRecording ? "bg-red-500 animate-pulse" : "bg-emerald-500"}`}></div>
            </div>
            <button
              type="submit"
              disabled={!input.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-xs font-semibold transition-all disabled:opacity-50 shadow-lg shadow-indigo-900/10 flex-1 sm:flex-none"
            >
              Send
            </button>
          </div>
        </form>
      </footer>
    </div>
  );
}
