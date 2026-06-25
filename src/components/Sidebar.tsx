/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  BookOpen, 
  BrainCircuit, 
  ChevronRight, 
  Library, 
  Plus, 
  Settings,
  GraduationCap
} from "lucide-react";
import { Subject } from "../types";

interface SidebarProps {
  subjects: Subject[];
  activeSubjectId?: string;
  onSelectSubject: (id: string) => void;
  onAddSubject: () => void;
}

export function Sidebar({ subjects, activeSubjectId, onSelectSubject, onAddSubject }: SidebarProps) {
  return (
    <div className="w-[240px] bg-zinc-950 border-r border-zinc-800 flex flex-col h-full overflow-hidden">
      <div className="p-6">
        <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
          <div className="w-5 h-5 bg-indigo-500 rounded-md"></div>
          Synapse AI
        </h1>
      </div>

      <nav className="flex-1 px-4 overflow-hidden">
        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 px-2">
          My Learning
        </div>
        <div className="space-y-1">
          {subjects.map((subject, index) => {
            const colors = ["bg-blue-500", "bg-purple-500", "bg-emerald-500", "bg-amber-500"];
            const colorClass = colors[index % colors.length];
            
            return (
              <div key={subject.id} className="group">
                <button
                  onClick={() => onSelectSubject(subject.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-[13px] ${
                    activeSubjectId === subject.id
                      ? "bg-zinc-800 text-zinc-50 font-medium"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-50"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${colorClass}`}></span>
                  <span className="flex-1 text-left truncate">{subject.name}</span>
                </button>
                
                {activeSubjectId === subject.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="ml-5 mt-1 space-y-1 overflow-hidden"
                  >
                    {subject.topics.map(topic => (
                      <button 
                        key={topic.id}
                        className="w-full text-left px-3 py-1.5 text-xs text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50 rounded-md transition-colors block truncate"
                      >
                        {topic.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
        
        <div className="mt-4 p-2 border-t border-zinc-800">
          <button 
            onClick={onAddSubject}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-zinc-400 opacity-60 hover:opacity-100 hover:bg-zinc-900 transition-all"
          >
            <span>+</span>
            <span>New Subject</span>
          </button>
        </div>
      </nav>

      <div className="p-4 mt-auto">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300 transition-all text-xs font-medium">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
}
