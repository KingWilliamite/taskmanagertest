import React from 'react';
import { Quest, QuestCategory, QuestDifficulty } from '../types';
import { CATEGORY_COLORS, DIFFICULTY_XP } from '../constants';
import { Check, X, Clock, Scroll } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  quest: Quest;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export const QuestCard: React.FC<Props> = ({ quest, onComplete, onDelete }) => {
  const categoryStyle = CATEGORY_COLORS[quest.category] || CATEGORY_COLORS[QuestCategory.GENERAL];
  
  const getDifficultyStars = (diff: QuestDifficulty) => {
    switch(diff) {
        case QuestDifficulty.TRIVIAL: return '½★';
        case QuestDifficulty.EASY: return '★';
        case QuestDifficulty.MEDIUM: return '★★';
        case QuestDifficulty.HARD: return '★★★';
        case QuestDifficulty.EPIC: return '★★★★';
        case QuestDifficulty.LEGENDARY: return '★★★★★';
        default: return '★';
    }
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20, rotate: (Math.random() * 2) - 1 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.02, rotate: 0, boxShadow: "0px 10px 15px -3px rgba(0,0,0,0.3)" }}
      className={`relative bg-parchment-100 p-4 mb-4 rounded-sm shadow-md border-l-4 ${quest.completed ? 'opacity-60 grayscale' : ''}`}
      style={{
        borderLeftColor: quest.category === QuestCategory.HEALTH ? '#b91c1c' : 
                         quest.category === QuestCategory.INTELLIGENCE ? '#1d4ed8' :
                         quest.category === QuestCategory.MONEY ? '#b45309' :
                         quest.category === QuestCategory.RELATIONSHIPS ? '#7e22ce' : '#44403c'
      }}
    >
      {/* Pin effect */}
      <div className="absolute -top-3 left-1/2 w-4 h-4 rounded-full bg-red-800 shadow-sm border border-red-900 transform -translate-x-1/2 z-10"></div>
      
      {/* Wax seal for urgent */}
      {quest.isUrgent && !quest.completed && (
        <div className="absolute -right-2 -top-2 w-12 h-12 bg-red-700 rounded-full flex items-center justify-center text-xs text-white font-medieval border-2 border-red-900 shadow-lg transform rotate-12 z-10">
            URGENT
        </div>
      )}

      <div className="flex justify-between items-start mb-2">
        <h3 className={`font-medieval text-lg leading-tight ${categoryStyle.split(' ')[0]}`}>{quest.title}</h3>
        <span className="text-xs font-bold text-ink-400 font-serif tracking-widest uppercase">{quest.category}</span>
      </div>

      <p className="font-hand text-xl text-ink-600 mb-3 leading-6">{quest.description}</p>

      <div className="flex justify-between items-end border-t border-ink-400/20 pt-2 mt-2">
        <div className="flex flex-col">
            <span className="text-xs text-ink-400 font-bold uppercase tracking-wide">Reward</span>
            <span className="text-sm font-medieval text-gold-800">{DIFFICULTY_XP[quest.difficulty]} XP</span>
            <span className="text-[10px] text-ink-400">{getDifficultyStars(quest.difficulty)} {quest.difficulty}</span>
        </div>

        <div className="flex gap-2">
            {!quest.completed && (
                <>
                <button 
                    onClick={() => onDelete(quest.id)}
                    className="p-2 text-red-800 hover:bg-red-100 rounded-full transition-colors"
                    title="Abandon Quest"
                >
                    <X className="w-5 h-5" />
                </button>
                <button 
                    onClick={() => onComplete(quest.id)}
                    className="p-2 text-green-800 hover:bg-green-100 rounded-full border border-green-800/30 transition-colors bg-parchment-200"
                    title="Complete Quest"
                >
                    <Check className="w-5 h-5" />
                </button>
                </>
            )}
             {quest.completed && (
                 <span className="font-hand text-2xl text-green-800 transform -rotate-12 border-2 border-green-800 px-2 rounded">
                     COMPLETED
                 </span>
             )}
        </div>
      </div>
    </motion.div>
  );
};