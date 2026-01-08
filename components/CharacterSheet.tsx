import React from 'react';
import { useGame } from '../context/GameContext';
import { getLevelFromXP, getXPForLevel } from '../constants';
import { StatType } from '../types';
import { Heart, BookOpen, Coins, Users, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const CharacterSheet: React.FC = () => {
  const { character } = useGame();
  
  if (!character) return null;

  const level = getLevelFromXP(character.xp);
  const nextLevelXP = getXPForLevel(level);
  const prevLevelXP = getXPForLevel(level - 1);
  const progress = ((character.xp - prevLevelXP) / (nextLevelXP - prevLevelXP)) * 100;

  const StatRow = ({ icon: Icon, label, value, color }: { icon: any, label: string, value: number, color: string }) => (
    <div className="flex items-center justify-between mb-2 p-2 rounded bg-parchment-300/50 border border-parchment-400">
      <div className="flex items-center gap-2">
        <Icon className={`w-5 h-5 ${color}`} />
        <span className="font-medieval text-ink-800">{label}</span>
      </div>
      <span className="font-bold font-hand text-xl text-ink-600">{value}</span>
    </div>
  );

  return (
    <div className="h-full p-6 flex flex-col relative overflow-hidden">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-gold-600 rounded-tl-xl opacity-50"></div>
      <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-gold-600 rounded-tr-xl opacity-50"></div>
      
      <div className="text-center mb-6">
        <h2 className="text-3xl font-medieval text-ink-900 border-b-2 border-ink-400 pb-2 mb-1">{character.name}</h2>
        <p className="text-ink-600 italic font-body text-lg">{character.title} • Lvl {level} {character.class}</p>
      </div>

      <div className="mb-6 relative">
        <div className="flex justify-between text-sm font-bold text-ink-600 mb-1">
          <span>XP</span>
          <span>{Math.floor(character.xp)} / {nextLevelXP}</span>
        </div>
        <div className="h-4 bg-ink-900/20 rounded-full overflow-hidden border border-ink-600">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-gradient-to-r from-blue-600 to-purple-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-red-900/10 p-3 rounded-lg border border-red-900/30 text-center">
          <div className="flex justify-center items-center gap-1 text-red-800 mb-1">
            <Heart className="w-4 h-4 fill-current" />
            <span className="font-bold">HP</span>
          </div>
          <span className="text-2xl font-medieval text-red-900">{Math.floor(character.hp)}</span>
        </div>
        <div className="bg-blue-900/10 p-3 rounded-lg border border-blue-900/30 text-center">
          <div className="flex justify-center items-center gap-1 text-blue-800 mb-1">
            <Zap className="w-4 h-4 fill-current" />
            <span className="font-bold">MP</span>
          </div>
          <span className="text-2xl font-medieval text-blue-900">{Math.floor(character.mp)}</span>
        </div>
      </div>

      <div className="space-y-1">
        <StatRow icon={Shield} label="Vitality" value={character.stats[StatType.VITALITY]} color="text-red-700" />
        <StatRow icon={BookOpen} label="Wisdom" value={character.stats[StatType.WISDOM]} color="text-blue-700" />
        <StatRow icon={Coins} label="Fortune" value={character.stats[StatType.FORTUNE]} color="text-amber-700" />
        <StatRow icon={Users} label="Charisma" value={character.stats[StatType.CHARISMA]} color="text-purple-700" />
      </div>

      <div className="mt-auto pt-4 border-t border-ink-400/30 flex justify-between items-center">
        <div className="flex items-center gap-2 text-gold-800">
            <Coins className="w-6 h-6 fill-gold-400 stroke-gold-800" />
            <span className="text-2xl font-medieval">{character.gold}</span>
        </div>
        <div className="text-sm text-ink-400 font-hand">
            Streak: {character.streak} days
        </div>
      </div>
    </div>
  );
};