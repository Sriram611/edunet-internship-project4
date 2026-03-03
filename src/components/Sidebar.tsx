import React from 'react';
import { UserProfile } from '../types';
import { Target, Activity, Heart, Utensils, Ban, Wallet } from 'lucide-react';

interface SidebarProps {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ profile, setProfile }) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  return (
    <div className="w-80 bg-white border-r border-zinc-200 h-screen overflow-y-auto p-6 flex flex-col gap-6">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
          <Activity className="text-white w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold text-zinc-900 tracking-tight">FitAI Profile</h1>
      </div>

      <div className="space-y-4">
        <ProfileField 
          label="Health Goals" 
          icon={<Target className="w-4 h-4" />}
          name="goals"
          value={profile.goals}
          onChange={handleChange}
          placeholder="e.g., Lose 5kg, Build muscle"
        />
        <ProfileField 
          label="Medical Conditions" 
          icon={<Heart className="w-4 h-4" />}
          name="medicalConditions"
          value={profile.medicalConditions}
          onChange={handleChange}
          placeholder="e.g., None, Low BP, Asthma"
        />
        <ProfileField 
          label="Fitness Routines" 
          icon={<Activity className="w-4 h-4" />}
          name="fitnessRoutines"
          value={profile.fitnessRoutines}
          onChange={handleChange}
          placeholder="e.g., 30 min walk daily"
        />
        <ProfileField 
          label="Food Preferences" 
          icon={<Utensils className="w-4 h-4" />}
          name="foodPreferences"
          value={profile.foodPreferences}
          onChange={handleChange}
          placeholder="e.g., Vegetarian, High Protein"
        />
        <ProfileField 
          label="Dietary Restrictions" 
          icon={<Ban className="w-4 h-4" />}
          name="dietaryRestrictions"
          value={profile.dietaryRestrictions}
          onChange={handleChange}
          placeholder="e.g., No nuts, Lactose intolerant"
        />
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            <Wallet className="w-4 h-4" /> Budget Level
          </label>
          <select
            name="budget"
            value={profile.budget}
            onChange={handleChange}
            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          >
            <option value="Low (Student Budget)">Low (Student Budget)</option>
            <option value="Moderate">Moderate</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-zinc-100">
        <p className="text-[10px] text-zinc-400 text-center uppercase tracking-widest">
          Powered by Gemini AI
        </p>
      </div>
    </div>
  );
};

interface ProfileFieldProps {
  label: string;
  icon: React.ReactNode;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
}

const ProfileField: React.FC<ProfileFieldProps> = ({ label, icon, name, value, onChange, placeholder }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
      {icon} {label}
    </label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={2}
      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
    />
  </div>
);

export default Sidebar;
