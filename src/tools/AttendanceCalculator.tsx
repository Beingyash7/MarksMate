import { useState } from 'react';
import { Calculator } from 'lucide-react';

export default function AttendanceCalculator() {
  const [totalClasses, setTotalClasses] = useState<number | ''>('');
  const [attendedClasses, setAttendedClasses] = useState<number | ''>('');
  const [targetPercentage, setTargetPercentage] = useState<number | ''>(75);
  const [result, setResult] = useState<{
    currentPercentage: number;
    classesNeeded: number;
    classesCanMiss: number;
    status: 'safe' | 'danger' | 'warning';
  } | null>(null);

  const calculateAttendance = () => {
    if (totalClasses === '' || attendedClasses === '' || targetPercentage === '') return;
    
    const total = Number(totalClasses);
    const attended = Number(attendedClasses);
    const target = Number(targetPercentage);

    if (total <= 0 || attended < 0 || attended > total || target <= 0 || target > 100) {
      alert("Please enter valid numbers. Attended classes cannot be more than total classes.");
      return;
    }

    const currentPercentage = (attended / total) * 100;
    
    let classesNeeded = 0;
    let classesCanMiss = 0;
    let status: 'safe' | 'danger' | 'warning' = 'warning';

    if (currentPercentage < target) {
      // Formula: (attended + x) / (total + x) = target / 100
      // 100 * attended + 100 * x = target * total + target * x
      // x * (100 - target) = target * total - 100 * attended
      // x = (target * total - 100 * attended) / (100 - target)
      classesNeeded = Math.ceil((target * total - 100 * attended) / (100 - target));
      status = 'danger';
    } else {
      // Formula: attended / (total + x) = target / 100
      // 100 * attended = target * total + target * x
      // target * x = 100 * attended - target * total
      // x = (100 * attended - target * total) / target
      classesCanMiss = Math.floor((100 * attended - target * total) / target);
      status = 'safe';
    }

    setResult({
      currentPercentage,
      classesNeeded,
      classesCanMiss,
      status
    });
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Total Classes Held</label>
          <input
            type="number"
            min="1"
            value={totalClasses}
            onChange={(e) => setTotalClasses(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg"
            placeholder="e.g., 40"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Classes Attended</label>
          <input
            type="number"
            min="0"
            value={attendedClasses}
            onChange={(e) => setAttendedClasses(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg"
            placeholder="e.g., 28"
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="block text-sm font-medium text-slate-700">Target Percentage (%)</label>
          <input
            type="number"
            min="1"
            max="100"
            value={targetPercentage}
            onChange={(e) => setTargetPercentage(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg"
            placeholder="e.g., 75"
          />
        </div>
      </div>

      <div className="flex justify-center pt-6 border-t border-slate-100">
        <button
          onClick={calculateAttendance}
          className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm"
        >
          <Calculator className="w-5 h-5 mr-2" /> Calculate Attendance
        </button>
      </div>

      {result && (
        <div className={`mt-8 p-6 border rounded-2xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500 ${
          result.status === 'safe' ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'
        }`}>
          <h3 className={`font-medium mb-2 ${result.status === 'safe' ? 'text-emerald-800' : 'text-rose-800'}`}>
            Current Attendance
          </h3>
          <div className={`text-5xl font-extrabold tracking-tight mb-4 ${result.status === 'safe' ? 'text-emerald-600' : 'text-rose-600'}`}>
            {result.currentPercentage.toFixed(2)}%
          </div>
          
          <div className={`text-lg font-medium ${result.status === 'safe' ? 'text-emerald-700' : 'text-rose-700'}`}>
            {result.status === 'safe' ? (
              <p>You can miss the next <strong>{result.classesCanMiss}</strong> class{result.classesCanMiss !== 1 && 'es'} and still maintain {targetPercentage}%.</p>
            ) : (
              <p>You need to attend the next <strong>{result.classesNeeded}</strong> class{result.classesNeeded !== 1 && 'es'} to reach {targetPercentage}%.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
