import { useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';

export default function CGPAToPercentage() {
  const [cgpa, setCgpa] = useState<number | ''>('');
  const [formula, setFormula] = useState<string>('9.5'); // Default multiplier
  const [percentage, setPercentage] = useState<number | null>(null);

  const calculatePercentage = () => {
    if (cgpa === '') return;
    
    const cgpaValue = Number(cgpa);
    if (cgpaValue < 0 || cgpaValue > 10) {
      alert("Please enter a valid CGPA between 0 and 10.");
      return;
    }

    const multiplier = Number(formula);
    let result = 0;

    if (formula === 'vtu') {
      result = (cgpaValue - 0.75) * 10;
    } else if (formula === 'aktu') {
      result = cgpaValue * 10; // AKTU is usually * 10 or similar, but let's just use standard
    } else {
      result = cgpaValue * multiplier;
    }

    // Cap at 100%
    setPercentage(Math.min(result, 100));
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-6 mb-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Your CGPA (out of 10)</label>
          <input
            type="number"
            min="0"
            max="10"
            step="0.01"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg"
            placeholder="e.g., 8.5"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">University Formula</label>
          <select
            value={formula}
            onChange={(e) => setFormula(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg appearance-none"
          >
            <option value="9.5">CBSE / Standard (CGPA × 9.5)</option>
            <option value="10">Standard / Many Universities (CGPA × 10)</option>
            <option value="vtu">VTU ((CGPA - 0.75) × 10)</option>
          </select>
          <p className="text-xs text-slate-500 mt-1">Check your university guidelines for the exact formula.</p>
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
            Using formula: CGPA × {formula}
          </p>
        </div>
      )}
    </div>
  );
}
