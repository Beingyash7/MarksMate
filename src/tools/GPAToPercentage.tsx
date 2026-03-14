import { useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';

export default function GPAToPercentage() {
  const [gpa, setGpa] = useState<number | ''>('');
  const [scale, setScale] = useState<string>('4.0');
  const [percentage, setPercentage] = useState<number | null>(null);

  const calculatePercentage = () => {
    if (gpa === '') return;
    
    const gpaValue = Number(gpa);
    const scaleValue = Number(scale);

    if (gpaValue < 0 || gpaValue > scaleValue) {
      alert(`Please enter a valid GPA between 0 and ${scaleValue}.`);
      return;
    }

    let result = 0;

    if (scale === '4.0') {
      // Common US conversion
      result = (gpaValue / 4.0) * 100;
    } else if (scale === '5.0') {
      result = (gpaValue / 5.0) * 100;
    } else {
      result = (gpaValue / scaleValue) * 100;
    }

    setPercentage(Math.min(result, 100));
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-6 mb-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Your GPA</label>
          <input
            type="number"
            min="0"
            max={scale}
            step="0.01"
            value={gpa}
            onChange={(e) => setGpa(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg"
            placeholder="e.g., 3.5"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">GPA Scale</label>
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
          onClick={calculatePercentage}
          className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm"
        >
          <ArrowRightLeft className="w-5 h-5 mr-2" /> Convert to Percentage
        </button>
      </div>

      {percentage !== null && (
        <div className="mt-8 p-6 bg-blue-50 border border-blue-100 rounded-2xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-blue-800 font-medium mb-2">Equivalent Percentage</h3>
          <div className="text-5xl font-extrabold text-blue-600 tracking-tight">
            {percentage.toFixed(2)}%
          </div>
          <p className="text-blue-600/80 text-sm mt-3">
            Based on a {scale} scale
          </p>
        </div>
      )}
    </div>
  );
}
