import React from 'react';
import { useGame } from '../context/GameContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { QuestCategory } from '../types';
import { CATEGORY_COLORS } from '../constants';

export const Stats: React.FC = () => {
  const { quests } = useGame();
  
  // Prepare Data for Category Pie Chart
  const categoryData = Object.values(QuestCategory).map(cat => ({
    name: cat,
    value: quests.filter(q => q.category === cat && q.completed).length
  })).filter(d => d.value > 0);

  const PIE_COLORS = {
    [QuestCategory.HEALTH]: '#b91c1c',
    [QuestCategory.INTELLIGENCE]: '#1d4ed8',
    [QuestCategory.MONEY]: '#b45309',
    [QuestCategory.RELATIONSHIPS]: '#7e22ce',
    [QuestCategory.GENERAL]: '#44403c',
  };

  // Prepare Data for Completion History (Last 7 days)
  const last7Days = Array.from({length: 7}, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const historyData = last7Days.map(date => ({
    date: date.slice(5), // MM-DD
    completed: quests.filter(q => q.completed && q.completedAt?.startsWith(date)).length
  }));

  return (
    <div className="h-full p-6 overflow-y-auto">
      <h2 className="text-3xl font-medieval text-ink-900 mb-6 text-center border-b border-ink-900/20 pb-4">Chronicles of Deeds</h2>
      
      <div className="mb-8">
        <h3 className="font-medieval text-lg text-ink-800 mb-4 text-center">Quest Mastery (Last 7 Suns)</h3>
        <div className="h-48 w-full bg-parchment-100/50 p-4 rounded border border-ink-400/30">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={historyData}>
              <XAxis dataKey="date" stroke="#4a3728" tick={{fontFamily: 'Cormorant Garamond'}} />
              <YAxis stroke="#4a3728" allowDecimals={false} tick={{fontFamily: 'Cormorant Garamond'}} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#f4e4bc', borderColor: '#4a3728', fontFamily: 'Cormorant Garamond' }}
              />
              <Bar dataKey="completed" fill="#8c7640" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h3 className="font-medieval text-lg text-ink-800 mb-4 text-center">Spheres of Influence</h3>
        <div className="h-48 w-full">
           <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[entry.name as QuestCategory]} stroke="#f4e4bc" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#f4e4bc', borderColor: '#4a3728', fontFamily: 'Cormorant Garamond' }}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-2">
            {categoryData.map(d => (
                <div key={d.name} className="flex items-center gap-1 text-xs font-bold text-ink-600 uppercase">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PIE_COLORS[d.name as QuestCategory]}}></div>
                    {d.name}
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};