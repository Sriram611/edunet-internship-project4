import { useState } from 'react';
import Sidebar from './components/Sidebar';
import MealPlanner from './components/MealPlanner';
import FoodAnalyzer from './components/FoodAnalyzer';
import WorkoutPlanner from './components/WorkoutPlanner';
import { UserProfile } from './types';
import { Utensils, Camera, Dumbbell, Sparkles } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'meal' | 'food' | 'workout'>('meal');
  const [profile, setProfile] = useState<UserProfile>({
    goals: '',
    medicalConditions: '',
    fitnessRoutines: '',
    foodPreferences: '',
    dietaryRestrictions: '',
    budget: 'Low (Student Budget)',
  });

  const tabs = [
    { id: 'meal', label: 'Meal Planning', icon: Utensils },
    { id: 'food', label: 'Food Analysis', icon: Camera },
    { id: 'workout', label: 'Workout Planner', icon: Dumbbell },
  ] as const;

  return (
    <div className="flex bg-zinc-50 min-h-screen font-sans text-zinc-900">
      <Sidebar profile={profile} setProfile={setProfile} />
      
      <main className="flex-1 h-screen overflow-y-auto">
        <header className="bg-white border-b border-zinc-200 px-8 py-4 sticky top-0 z-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex bg-zinc-100 p-1 rounded-xl">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activeTab === tab.id 
                      ? "bg-white text-zinc-900 shadow-sm" 
                      : "text-zinc-500 hover:text-zinc-700 hover:bg-zinc-200/50"
                  )}
                >
                  <tab.icon className={cn("w-4 h-4", activeTab === tab.id ? "text-emerald-600" : "text-zinc-400")} />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">AI Health Companion</span>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'meal' && <MealPlanner profile={profile} />}
          {activeTab === 'food' && <FoodAnalyzer />}
          {activeTab === 'workout' && <WorkoutPlanner profile={profile} />}
        </div>
      </main>
    </div>
  );
}
