import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { UserProfile } from '../types';
import { generateWorkoutPlan } from '../services/gemini';
import { Loader2, Send, Dumbbell } from 'lucide-react';

interface WorkoutPlannerProps {
  profile: UserProfile;
}

const WorkoutPlanner: React.FC<WorkoutPlannerProps> = ({ profile }) => {
  const [needs, setNeeds] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const result = await generateWorkoutPlan(profile, needs);
      setPlan(result || "Failed to generate plan.");
    } catch (error) {
      console.error(error);
      setPlan("Error generating plan. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-zinc-900 mb-4 flex items-center gap-2">
          <Dumbbell className="text-emerald-600" /> Personalized Workout Routine
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">Describe your current needs</label>
            <textarea
              value={needs}
              onChange={(e) => setNeeds(e.target.value)}
              placeholder="e.g., I only have 20 mins a day and no equipment in my dorm."
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 h-32 resize-none"
            />
          </div>
          
          <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-100">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Current Profile Context</h3>
            <div className="space-y-2 text-xs text-zinc-600">
              <p><span className="font-semibold">Goal:</span> {profile.goals || 'Not set'}</p>
              <p><span className="font-semibold">Medical:</span> {profile.medicalConditions || 'None'}</p>
              <p><span className="font-semibold">Routine:</span> {profile.fitnessRoutines || 'Not set'}</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-zinc-900 text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          Generate Personalized Workout Plan
        </button>
      </div>

      {plan && (
        <div className="bg-white rounded-2xl border border-zinc-200 p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="markdown-body prose prose-emerald max-w-none">
            <Markdown>{plan}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutPlanner;
