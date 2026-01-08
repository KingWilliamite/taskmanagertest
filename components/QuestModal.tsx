import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { QuestCategory, QuestDifficulty } from '../types';
import { generateQuestFlavor } from '../services/geminiService';
import { X, Sparkles, PenTool } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const QuestModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { addQuest } = useGame();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<QuestCategory>(QuestCategory.GENERAL);
  const [difficulty, setDifficulty] = useState<QuestDifficulty>(QuestDifficulty.EASY);
  const [isGenerating, setIsGenerating] = useState(false);
  const [useAI, setUseAI] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    
    addQuest({
      title,
      description,
      category,
      difficulty,
      isUrgent: false,
    });
    
    // Reset
    setTitle('');
    setDescription('');
    onClose();
  };

  const handleMagicGeneration = async () => {
    if (!title) return;
    setIsGenerating(true);
    const result = await generateQuestFlavor(title);
    setIsGenerating(false);

    if (result) {
      setTitle(result.title);
      setDescription(result.description);
      // Map AI difficulty string to Enum
      const diffKey = result.difficulty.toUpperCase() as keyof typeof QuestDifficulty;
      if (QuestDifficulty[diffKey]) {
        setDifficulty(QuestDifficulty[diffKey]);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
        <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-parchment-200 w-full max-w-lg rounded-lg shadow-2xl border-4 border-ink-800 relative overflow-hidden"
        >
             {/* Background Texture */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-paper-texture mix-blend-multiply"></div>

            <div className="p-6 relative z-10">
                <div className="flex justify-between items-center mb-6 border-b-2 border-ink-800/20 pb-2">
                    <h2 className="text-2xl font-medieval text-ink-900">New Quest Contract</h2>
                    <button onClick={onClose} className="text-ink-600 hover:text-ink-900">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="block font-medieval text-ink-800">Quest Objective</label>
                            {/* Gemini Toggle */}
                            <button 
                                type="button"
                                onClick={() => setUseAI(!useAI)}
                                className={`text-xs flex items-center gap-1 ${useAI ? 'text-magic-400 font-bold' : 'text-ink-400'}`}
                            >
                                <Sparkles className="w-3 h-3" />
                                {useAI ? "Magic Enabled" : "Enable Magic"}
                            </button>
                        </div>
                        <div className="flex gap-2">
                            <input 
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g., Wash the Dishes"
                                className="flex-1 bg-parchment-100 border-b-2 border-ink-400 focus:border-magic-400 outline-none px-2 py-1 font-hand text-xl text-ink-900 placeholder-ink-400/50"
                                autoFocus
                            />
                            {useAI && (
                                <button
                                    type="button"
                                    onClick={handleMagicGeneration}
                                    disabled={isGenerating || !title}
                                    className="bg-magic-800 text-parchment-200 p-2 rounded hover:bg-magic-400 disabled:opacity-50 transition-colors"
                                    title="Consult the Oracle"
                                >
                                    {isGenerating ? <Sparkles className="w-5 h-5 animate-spin" /> : <PenTool className="w-5 h-5" />}
                                </button>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block font-medieval text-ink-800 mb-1">Details</label>
                        <textarea 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Optional flavor text..."
                            rows={3}
                            className="w-full bg-parchment-100 border border-ink-400/30 rounded p-2 font-hand text-lg text-ink-800 focus:border-ink-600 outline-none resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block font-medieval text-ink-800 mb-1">Category</label>
                            <select 
                                value={category}
                                onChange={(e) => setCategory(e.target.value as QuestCategory)}
                                className="w-full bg-parchment-100 border border-ink-400/30 rounded p-2 font-body text-ink-900"
                            >
                                {Object.values(QuestCategory).map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block font-medieval text-ink-800 mb-1">Difficulty</label>
                            <select 
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value as QuestDifficulty)}
                                className="w-full bg-parchment-100 border border-ink-400/30 rounded p-2 font-body text-ink-900"
                            >
                                {Object.values(QuestDifficulty).map(d => (
                                    <option key={d} value={d}>{d}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button 
                            type="submit"
                            className="bg-ink-800 text-parchment-100 font-medieval px-6 py-2 rounded shadow-lg hover:bg-ink-600 active:scale-95 transition-all flex items-center gap-2"
                        >
                            <PenTool className="w-4 h-4" />
                            Sign Contract
                        </button>
                    </div>

                </form>
            </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};