import React, { useState, useRef } from 'react';
import Markdown from 'react-markdown';
import { analyzeFoodImage } from '../services/gemini';
import { Camera, Upload, Loader2, Image as ImageIcon } from 'lucide-react';

const FoodAnalyzer: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image || loading) return;
    setLoading(true);
    try {
      const result = await analyzeFoodImage(image);
      setAnalysis(result || "Could not analyze image.");
    } catch (error) {
      console.error(error);
      setAnalysis("Error analyzing image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-zinc-900 mb-4 flex items-center gap-2">
          <Camera className="text-emerald-600" /> AI Food Analysis
        </h2>
        <p className="text-zinc-500 text-sm mb-6">Upload a photo of your meal to get instant nutritional insights and student-friendly advice.</p>

        <div className="flex flex-col items-center justify-center border-2 border-dashed border-zinc-200 rounded-2xl p-8 bg-zinc-50 transition-colors hover:bg-zinc-100/50">
          {image ? (
            <div className="relative w-full max-w-md aspect-video rounded-xl overflow-hidden shadow-lg">
              <img src={image} alt="Meal" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <button 
                onClick={() => setImage(null)}
                className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                ×
              </button>
            </div>
          ) : (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center cursor-pointer"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                <Upload className="text-zinc-400 w-8 h-8" />
              </div>
              <p className="text-sm font-medium text-zinc-900">Click to upload or drag and drop</p>
              <p className="text-xs text-zinc-400 mt-1">JPG, PNG (max 5MB)</p>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        {image && !analysis && (
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full mt-6 bg-emerald-600 text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ImageIcon className="w-5 h-5" />}
            Analyze Nutrition
          </button>
        )}
      </div>

      {analysis && (
        <div className="bg-white rounded-2xl border border-zinc-200 p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="markdown-body prose prose-emerald max-w-none">
            <Markdown>{analysis}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodAnalyzer;
