import { useState } from 'react';
import { Percent } from 'lucide-react';

export default function PercentageToCGPA() {
  const [percentage, setPercentage] = useState<number | ''>('');
  const [formula, setFormula] = useState<string>('9.5');
  const [cgpa, setCgpa] = useState<number | null>(null);

  const calculateCGPA = () => {
    if (percentage === '') return;
    
    const percValue = Number(percentage);
    if (percValue < 0 || percValue > 100) {
      alert("Please enter a valid percentage between 0 and 100.");
      return;
    }

    let result = 0;

    if (formula === 'vtu') {
      result = (percValue / 10) + 0.75;
    } else {
      const divisor = Number(formula);
      result = percValue / divisor;
    }

    // Cap at 10
    setCgpa(Math.min(result, 10));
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
          <label className="block text-sm font-medium text-slate-700">University Formula</label>
          <select
            value={formula}
            onChange={(e) => setFormula(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg appearance-none"
          >
            <option value="9.5">CBSE / Standard (Percentage ÷ 9.5)</option>
            <option value="10">Standard / Many Universities (Percentage ÷ 10)</option>
            <option value="vtu">VTU ((Percentage ÷ 10) + 0.75)</option>
          </select>
          <p className="text-xs text-slate-500 mt-1">Check your university guidelines for the exact formula.</p>
        </div>
      </div>

      <div className="flex justify-center pt-6 border-t border-slate-100">
        <button
          onClick={calculateCGPA}
          className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm"
        >
          <Percent className="w-5 h-5 mr-2" /> Convert to CGPA
        </button>
      </div>

      {cgpa !== null && (
        <div className="mt-8 p-6 bg-blue-50 border border-blue-100 rounded-2xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-blue-800 font-medium mb-2">Equivalent CGPA</h3>
          <div className="text-5xl font-extrabold text-blue-600 tracking-tight">
            {cgpa.toFixed(2)}
          </div>
          <p className="text-blue-600/80 text-sm mt-3">
            Out of 10
          </p>
        </div>
      )}
    </div>
  );
}
