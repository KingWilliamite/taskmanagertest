import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { CharacterSheet } from './components/CharacterSheet';
import { QuestCard } from './components/QuestCard';
import { QuestModal } from './components/QuestModal';
import { Stats } from './components/Stats';
import { RewardDisplay } from './components/RewardDisplay';
import { CharacterClass, Quest, QuestCategory } from './types';
import { Sword, Scroll, BarChart3, Feather } from 'lucide-react';
import { motion } from 'framer-motion';

const MainBook: React.FC = () => {
  const { character, quests, view, completeQuest, deleteQuest, setView } = useGame();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<QuestCategory | 'All'>('All');

  if (!character) return null; // Should be handled by CharacterCreation

  const activeQuests = quests.filter(q => !q.completed).filter(q => filter === 'All' || q.category === filter);
  const completedQuests = quests.filter(q => q.completed).slice(0, 20); // Show recent 20

  return (
    <div className="relative min-h-screen p-4 md:p-8 flex items-center justify-center overflow-hidden">
      <RewardDisplay />
      
      {/* Book Container */}
      <div className="relative w-full max-w-6xl h-[85vh] bg-parchment-200 rounded-lg shadow-2xl flex flex-col md:flex-row border-4 border-ink-900/50 overflow-hidden">
        
        {/* Book Binding/Spine visual */}
        <div className="absolute left-1/2 top-0 bottom-0 w-8 -ml-4 bg-gradient-to-r from-ink-900/10 via-ink-800/40 to-ink-900/10 z-20 hidden md:block pointer-events-none"></div>

        {/* Left Page (Navigation & Main Content) */}
        <div className="flex-1 flex flex-col relative border-r border-ink-900/10 bg-paper-texture">
          {/* Top Tabs */}
          <div className="h-16 bg-ink-900 flex items-center px-4 justify-between shadow-lg z-30">
            <h1 className="text-gold-400 font-medieval text-xl tracking-wider hidden sm:block">Quest Journal</h1>
            <div className="flex gap-1">
                <button onClick={() => setView('active')} className={`p-2 rounded ${view === 'active' ? 'bg-parchment-200 text-ink-900' : 'text-gold-200 hover:bg-white/10'}`}>
                    <Scroll className="w-5 h-5" />
                </button>
                <button onClick={() => setView('character')} className={`p-2 rounded ${view === 'character' ? 'bg-parchment-200 text-ink-900' : 'text-gold-200 hover:bg-white/10'}`}>
                    <Sword className="w-5 h-5" />
                </button>
                <button onClick={() => setView('stats')} className={`p-2 rounded ${view === 'stats' ? 'bg-parchment-200 text-ink-900' : 'text-gold-200 hover:bg-white/10'}`}>
                    <BarChart3 className="w-5 h-5" />
                </button>
            </div>
          </div>

          <div className="flex-1 overflow-hidden relative p-2 md:p-6">
            
            {view === 'active' && (
              <div className="h-full flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-3xl font-medieval text-ink-900">Active Quests</h2>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-ink-800 text-parchment-100 px-4 py-2 rounded font-medieval hover:bg-ink-600 flex items-center gap-2 shadow-lg"
                  >
                    <Feather className="w-4 h-4" /> New Quest
                  </button>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-2 mb-2 scrollbar-hide">
                    {['All', ...Object.values(QuestCategory)].map(cat => (
                        <button 
                            key={cat}
                            onClick={() => setFilter(cat as any)}
                            className={`px-3 py-1 text-sm font-medieval rounded-full border border-ink-800/20 whitespace-nowrap ${filter === cat ? 'bg-ink-800 text-parchment-100' : 'bg-parchment-100 text-ink-600 hover:bg-parchment-300'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="flex-1 overflow-y-auto pr-2 pb-20 md:pb-0">
                  {activeQuests.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-ink-400 opacity-70">
                      <Feather size={48} className="mb-2" />
                      <p className="font-hand text-2xl">The quest log is empty...</p>
                    </div>
                  ) : (
                    activeQuests.map(q => (
                      <QuestCard key={q.id} quest={q} onComplete={completeQuest} onDelete={deleteQuest} />
                    ))
                  )}
                </div>
              </div>
            )}

            {view === 'character' && <CharacterSheet />}
            {view === 'stats' && <Stats />}

          </div>
        </div>

        {/* Right Page (Log / Desktop only view) */}
        <div className="flex-1 relative bg-parchment-100 hidden md:flex md:flex-col bg-paper-texture">
           <div className="absolute inset-0 bg-gradient-to-l from-black/5 to-transparent pointer-events-none"></div>
           
           <div className="p-8 h-full overflow-y-auto">
             <h2 className="text-3xl font-medieval text-ink-800 mb-6 text-center border-b border-ink-800 pb-2">Journal of Deeds</h2>
             
             <div className="space-y-4">
               {completedQuests.length === 0 ? (
                 <p className="text-center font-hand text-xl text-ink-400 mt-10">No tales to tell yet, adventurer.</p>
               ) : (
                 completedQuests.map(q => (
                   <div key={q.id} className="border-b border-ink-400/20 pb-2">
                     <div className="flex justify-between items-baseline">
                        <span className="font-medieval text-ink-700 line-through decoration-ink-400">{q.title}</span>
                        <span className="text-xs font-serif text-ink-500">{q.completedAt?.split('T')[0]}</span>
                     </div>
                     <p className="font-hand text-lg text-ink-500 truncate">{q.description}</p>
                   </div>
                 ))
               )}
             </div>
           </div>
        </div>
      </div>

      <QuestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

const CharacterCreation: React.FC = () => {
    const { createCharacter } = useGame();
    const [name, setName] = useState('');
    const [title, setTitle] = useState('');
    const [cls, setCls] = useState<CharacterClass>(CharacterClass.ADVENTURER);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && title) createCharacter(name, title, cls);
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-parchment-200 max-w-2xl w-full p-8 rounded-lg shadow-2xl border-4 border-ink-900"
            >
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-medieval text-ink-900 mb-2">Who are you, traveler?</h1>
                    <p className="font-hand text-2xl text-ink-600">The ink is wet, the page is blank...</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block font-medieval text-lg text-ink-800 mb-1">Name</label>
                        <input required value={name} onChange={e => setName(e.target.value)} className="w-full bg-parchment-100 border-b-2 border-ink-800 p-2 font-hand text-2xl focus:outline-none focus:border-gold-600 bg-transparent" placeholder="Aragorn..." />
                    </div>
                    <div>
                        <label className="block font-medieval text-lg text-ink-800 mb-1">Title</label>
                        <input required value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-parchment-100 border-b-2 border-ink-800 p-2 font-hand text-2xl focus:outline-none focus:border-gold-600 bg-transparent" placeholder="The Procrastinator..." />
                    </div>
                    <div>
                        <label className="block font-medieval text-lg text-ink-800 mb-2">Class</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                            {Object.values(CharacterClass).map(c => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => setCls(c)}
                                    className={`p-3 rounded border-2 font-medieval transition-all ${cls === c ? 'bg-ink-800 text-parchment-100 border-ink-900 scale-105 shadow-lg' : 'border-ink-400/50 text-ink-600 hover:border-ink-600'}`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                        <p className="mt-2 text-sm text-ink-500 font-serif italic text-center">
                            {cls === CharacterClass.WARRIOR && "Bonus XP for Health tasks."}
                            {cls === CharacterClass.SCHOLAR && "Bonus XP for Intelligence tasks."}
                            {cls === CharacterClass.MERCHANT && "Bonus XP for Money tasks."}
                            {cls === CharacterClass.DIPLOMAT && "Bonus XP for Relationship tasks."}
                            {cls === CharacterClass.ADVENTURER && "Small XP bonus for everything."}
                        </p>
                    </div>

                    <button type="submit" className="w-full bg-red-800 text-parchment-100 font-medieval text-xl py-4 rounded hover:bg-red-900 shadow-xl transition-all border border-red-950 mt-4">
                        Begin Adventure
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <GameProvider>
            <AppContent />
        </GameProvider>
    );
};

const AppContent: React.FC = () => {
    const { character } = useGame();
    return character ? <MainBook /> : <CharacterCreation />;
};

export default App;