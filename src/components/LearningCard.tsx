/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  CheckCircle2, 
  HelpCircle, 
  Info, 
  Lightbulb,
  ArrowRight,
  RotateCcw
} from "lucide-react";

interface CardProps {
  type: string;
  data: any;
  content: string;
}

export function LearningCard({ type, data, content }: CardProps) {
  if (type === "explanation") {
    return (
      <motion.div 
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 my-4 shadow-sm"
      >
        <div className="flex justify-between items-start mb-3">
          <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            Concept Explanation
          </span>
          <Info className="w-4 h-4 text-zinc-600" />
        </div>
        
        <h3 className="font-bold text-lg text-zinc-50 mb-3">{data.concept}</h3>
        
        {data.formula && (
          <div className="bg-zinc-900 rounded-lg p-3 mb-4 font-mono text-indigo-300 text-center text-lg border border-zinc-800">
            {data.formula}
          </div>
        )}
        
        <p className="text-zinc-400 text-sm leading-relaxed mb-4">{data.simplified}</p>
        
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-3">
          <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Practical Example</div>
          <p className="text-zinc-300 text-sm italic">"{data.example}"</p>
        </div>
      </motion.div>
    );
  }

  if (type === "quiz") {
    return (
      <motion.div 
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 my-4"
      >
        <div className="flex justify-between items-start mb-3">
          <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Quick Check
          </span>
          <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Self Assessment</span>
        </div>
        
        <p className="text-zinc-100 mb-5 text-sm font-medium leading-relaxed">{data.question}</p>
        
        <div className="grid grid-cols-1 gap-2">
          {data.options.map((option: string, i: number) => (
            <button 
              key={i}
              className="w-full text-left px-4 py-3 rounded-lg bg-zinc-900/30 border border-zinc-700 hover:border-indigo-500 hover:bg-indigo-500/5 transition-all text-zinc-300 text-xs flex items-center justify-between group"
            >
              <span>{option}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-indigo-500" />
            </button>
          ))}
        </div>
      </motion.div>
    );
  }

  if (type === "flashcard") {
    return (
      <motion.div 
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="perspective-1000 group relative w-full h-40 my-4 cursor-pointer"
      >
        <div className="relative w-full h-full duration-500 preserve-3d group-hover:rotate-y-180">
          <div className="absolute inset-0 backface-hidden bg-zinc-800 border border-zinc-700 rounded-xl p-6 flex flex-col items-center justify-center text-center">
            <span className="text-zinc-600 text-[10px] font-bold uppercase mb-3 tracking-widest">Flashcard</span>
            <p className="text-base font-medium text-zinc-100">{data.front}</p>
          </div>
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-zinc-800 border border-indigo-500/30 rounded-xl p-6 flex items-center justify-center text-center shadow-lg">
            <p className="text-sm text-zinc-300 leading-relaxed italic">{data.back}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (type === "progress") {
    return (
      <motion.div 
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 my-4"
      >
        <div className="flex items-center gap-2 mb-4 text-emerald-400">
          <CheckCircle2 className="w-4 h-4" />
          <h3 className="font-bold text-sm tracking-tight">Milestone Reached</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div className="space-y-2">
            <h4 className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">Mastered</h4>
            <div className="space-y-1">
              {data.topicsCompleted.slice(0, 2).map((topic: string) => (
                <div key={topic} className="flex items-center gap-2 text-[11px] text-emerald-400/80">
                  <div className="w-1 h-1 rounded-full bg-emerald-500" />
                  <span className="truncate">{topic}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">Growth Areas</h4>
            <div className="space-y-1">
              {data.weakAreas.slice(0, 2).map((area: string) => (
                <div key={area} className="flex items-center gap-2 text-[11px] text-amber-400/80">
                  <div className="w-1 h-1 rounded-full bg-amber-500" />
                  <span className="truncate">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="pt-4 border-t border-zinc-700 flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Next Up</p>
            <p className="text-zinc-200 text-xs font-medium truncate">{data.nextTopic}</p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg transition-colors text-[11px] font-bold uppercase tracking-wider">
            Begin
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="prose prose-invert max-w-none prose-p:text-zinc-300 prose-p:text-sm prose-p:leading-relaxed prose-headings:text-zinc-100 prose-strong:text-indigo-400">
      <div className="bg-zinc-800/30 p-4 rounded-2xl border border-zinc-800/50 text-zinc-300 text-sm leading-relaxed">
        {content}
      </div>
    </div>
  );
}
