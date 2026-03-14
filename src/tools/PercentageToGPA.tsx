import { useState } from 'react';
import { Percent } from 'lucide-react';

export default function PercentageToGPA() {
  const [percentage, setPercentage] = useState<number | ''>('');
  const [scale, setScale] = useState<string>('4.0');
  const [gpa, setGpa] = useState<number | null>(null);

  const calculateGPA = () => {
    if (percentage === '') return;
    
    const percValue = Number(percentage);
    if (percValue < 0 || percValue > 100) {
      alert("Please enter a valid percentage between 0 and 100.");
      return;
    }

    let result = 0;
    const scaleValue = Number(scale);

    if (scale === '4.0') {
      // Standard US conversion
      result = (percValue / 100) * 4.0;
    } else if (scale === '5.0') {
      result = (percValue / 100) * 5.0;
    } else {
      result = (percValue / 100) * scaleValue;
    }

    setGpa(Math.min(result, scaleValue));
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-6 mb-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Your Percentage (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            step="0.01"
            value={percentage}
            onChange={(e) => setPercentage(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg"
            placeholder="e.g., 85.5"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Target GPA Scale</label>
          <select
            value={scale}
            onChange={(e) => setScale(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg appearance-none"
          >
            <option value="4.0">4.0 Scale (Standard US)</option>
            <option value="5.0">5.0 Scale</option>
          </select>
        </div>
      </div>

      <div className="flex justify-center pt-6 border-t border-slate-100">
        <button
          onClick={calculateGPA}
          className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm"
        >
          <Percent className="w-5 h-5 mr-2" /> Convert to GPA
        </button>
      </div>

      {gpa !== null && (
        <div className="mt-8 p-6 bg-blue-50 border border-blue-100 rounded-2xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-blue-800 font-medium mb-2">Equivalent GPA</h3>
          <div className="text-5xl font-extrabold text-blue-600 tracking-tight">
            {gpa.toFixed(2)}
          </div>
          <p className="text-blue-600/80 text-sm mt-3">
            On a {scale} scale
          </p>
        </div>
      )}
    </div>
  );
}
