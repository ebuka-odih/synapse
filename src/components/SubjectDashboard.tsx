/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  TrendingUp, 
  Clock, 
  Target, 
  AlertCircle,
  Play,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { Subject } from "../types";

interface DashboardProps {
  subject: Subject;
  onStartLesson: () => void;
}

export function SubjectDashboard({ subject, onStartLesson }: DashboardProps) {
  return (
    <div className="flex-1 bg-zinc-900 p-4 md:p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 md:pb-8 border-b border-zinc-800 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">Subject Overview</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-50">{subject.name}</h2>
          </div>
          <button 
            onClick={onStartLesson}
            className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-900/20 flex items-center justify-center gap-2 group text-sm"
          >
            <span>Resume Session</span>
            <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-zinc-800 border border-zinc-700 p-5 rounded-2xl">
            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-3">Mastery Progress</p>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-black text-zinc-100">{subject.progress}%</span>
              <span className="text-indigo-400 text-[10px] font-bold tracking-tight uppercase">Current</span>
            </div>
            <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${subject.progress}%` }}
                className="h-full bg-gradient-to-r from-indigo-600 to-purple-500"
              />
            </div>
          </div>

          <div className="bg-zinc-800 border border-zinc-700 p-5 rounded-2xl">
            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-3">Weekly Activity</p>
            <div className="flex gap-1.5">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                <div 
                  key={day + i}
                  className={`w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold border ${
                    i < 3 
                      ? "bg-indigo-500 border-indigo-400 text-white" 
                      : "bg-zinc-900 border-zinc-800 text-zinc-600"
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
            <p className="text-[10px] text-zinc-500 mt-3 italic font-medium">3 Day Study Heat</p>
          </div>

          <div className="bg-zinc-800 border border-zinc-700 p-5 rounded-2xl">
            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-3">Tutor Observations</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                <div className="w-1 h-1 rounded-full bg-emerald-500"></div>
                <span>Fast learner in core concepts</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                <div className="w-1 h-1 rounded-full bg-amber-500"></div>
                <span>Requires more practice tasks</span>
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap */}
        <div className="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider">Curriculum Roadmap</h3>
            <span className="text-[10px] text-zinc-500 font-bold uppercase">{subject.topics.length} Modules Total</span>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {subject.topics.map((topic, i) => (
              <div 
                key={topic.id}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  topic.completed 
                    ? "bg-zinc-900/50 border-emerald-500/10 opacity-50" 
                    : "bg-zinc-800 border-zinc-700 shadow-sm"
                }`}
              >
                <div className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold ${
                  topic.completed ? "bg-emerald-500/20 text-emerald-400" : "bg-zinc-700 text-zinc-400"
                }`}>
                  0{i + 1}
                </div>
                <span className={`flex-1 text-xs font-semibold ${topic.completed ? "text-emerald-400" : "text-zinc-100"}`}>
                  {topic.name}
                </span>
                {topic.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-zinc-700" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Personalized Memory */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/20 to-transparent border border-indigo-500/10">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest">AI Context Memory</span>
          </div>
          <p className="text-zinc-400 text-xs leading-relaxed italic opacity-80">
            "{subject.memory || "I am currently building your personal learning profile. Complete more sessions to unlock tailored guidance."}"
          </p>
        </div>
      </div>
    </div>
  );
}
