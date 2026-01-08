import React from 'react';
import { useGame } from '../context/GameContext';
import { motion, AnimatePresence } from 'framer-motion';
import { RewardTier } from '../types';
import { Gift, Shield, XCircle } from 'lucide-react';

export const RewardDisplay: React.FC = () => {
  const { isLevelUp, pendingReward, closeLevelUp, claimReward } = useGame();

  return (
    <AnimatePresence>
      {(isLevelUp || pendingReward) && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          
          {isLevelUp && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="bg-gradient-to-b from-blue-900 to-black border-4 border-gold-400 p-8 rounded-xl text-center shadow-2xl max-w-md w-full relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 animate-pulse"></div>
                <h1 className="text-4xl font-medieval text-gold-400 mb-2 drop-shadow-lg">LEVEL UP!</h1>
                <p className="text-blue-200 font-body text-xl italic mb-6">"Your power grows, hero. The legends speak of your ascent."</p>
                <div className="flex justify-center gap-4 mb-6">
                    <div className="bg-white/10 p-2 rounded text-green-400 font-bold">+1 ALL STATS</div>
                    <div className="bg-white/10 p-2 rounded text-red-400 font-bold">MAX HP UP</div>
                </div>
                <button 
                    onClick={closeLevelUp}
                    className="bg-gold-600 hover:bg-gold-500 text-black font-medieval px-8 py-3 rounded shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                    Accept Power
                </button>
            </motion.div>
          )}

          {!isLevelUp && pendingReward && (
             <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-parchment-200 border-8 border-double border-ink-800 p-8 rounded-lg text-center shadow-2xl max-w-sm w-full relative"
             >
                 <h2 className="text-3xl font-medieval text-ink-900 mb-4">Treasure Found!</h2>
                 
                 <div className="my-6 flex justify-center">
                    <motion.div 
                        animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <Gift size={80} className={`${
                            pendingReward === RewardTier.LEGENDARY ? 'text-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.8)]' :
                            pendingReward === RewardTier.EPIC ? 'text-purple-600 drop-shadow-[0_0_10px_rgba(147,51,234,0.5)]' :
                            pendingReward === RewardTier.RARE ? 'text-blue-600' :
                            pendingReward === RewardTier.UNCOMMON ? 'text-green-600' : 'text-stone-500'
                        }`} />
                    </motion.div>
                 </div>

                 <p className="font-medieval text-2xl mb-2 uppercase tracking-widest" style={{
                      color: pendingReward === RewardTier.LEGENDARY ? '#f97316' :
                             pendingReward === RewardTier.EPIC ? '#9333ea' :
                             pendingReward === RewardTier.RARE ? '#2563eb' :
                             pendingReward === RewardTier.UNCOMMON ? '#16a34a' : '#78716c'
                 }}>
                     {pendingReward} Loot
                 </p>

                 <p className="font-hand text-xl text-ink-600 mb-6">
                     {pendingReward === RewardTier.COMMON ? "A small trinket for your troubles." :
                      pendingReward === RewardTier.LEGENDARY ? "BY THE GODS! A legendary artifact!" :
                      "The fates have smiled upon you."}
                 </p>

                 <button 
                    onClick={claimReward}
                    className="w-full bg-ink-800 text-parchment-100 font-medieval py-3 rounded hover:bg-ink-600 transition-colors"
                 >
                     Claim to Inventory
                 </button>
             </motion.div>
          )}

        </div>
      )}
    </AnimatePresence>
  );
};