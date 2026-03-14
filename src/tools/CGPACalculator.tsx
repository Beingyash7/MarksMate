import { useState } from 'react';
import { Plus, Trash2, Calculator } from 'lucide-react';

interface Semester {
  id: string;
  sgpa: number;
  credits: number;
}

export default function CGPACalculator() {
  const [semesters, setSemesters] = useState<Semester[]>([
    { id: '1', sgpa: 8.5, credits: 20 },
    { id: '2', sgpa: 9.0, credits: 22 },
  ]);
  const [cgpa, setCgpa] = useState<number | null>(null);

  const addSemester = () => {
    setSemesters([...semesters, { id: Date.now().toString(), sgpa: 0, credits: 20 }]);
  };

  const removeSemester = (id: string) => {
    if (semesters.length > 1) {
      setSemesters(semesters.filter(s => s.id !== id));
    }
  };

  const updateSemester = (id: string, field: keyof Semester, value: number) => {
    setSemesters(semesters.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const calculateCGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    semesters.forEach(sem => {
      totalCredits += sem.credits;
      totalPoints += sem.sgpa * sem.credits;
    });

    if (totalCredits > 0) {
      setCgpa(Number((totalPoints / totalCredits).toFixed(2)));
    } else {
      setCgpa(0);
    }
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="space-y-4 mb-8">
        <div className="grid grid-cols-12 gap-4 text-sm font-medium text-slate-500 mb-2 px-2">
          <div className="col-span-5 sm:col-span-6">Semester</div>
          <div className="col-span-3 sm:col-span-3 text-center">SGPA</div>
          <div className="col-span-3 sm:col-span-2 text-center">Credits</div>
          <div className="col-span-1"></div>
        </div>

        {semesters.map((sem, index) => (
          <div key={sem.id} className="grid grid-cols-12 gap-2 sm:gap-4 items-center">
            <div className="col-span-5 sm:col-span-6">
              <input
                type="text"
                placeholder={`Semester ${index + 1}`}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
                defaultValue={`Semester ${index + 1}`}
              />
            </div>
            <div className="col-span-3 sm:col-span-3">
              <input
                type="number"
                min="0"
                max="10"
                step="0.01"
                value={sem.sgpa || ''}
                onChange={(e) => updateSemester(sem.id, 'sgpa', parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-center"
                placeholder="0.00"
              />
            </div>
            <div className="col-span-3 sm:col-span-2">
              <input
                type="number"
                min="1"
                max="50"
                value={sem.credits || ''}
                onChange={(e) => updateSemester(sem.id, 'credits', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-center"
                placeholder="20"
              />
            </div>
            <div className="col-span-1 flex justify-center">
              <button
                onClick={() => removeSemester(sem.id)}
                disabled={semesters.length <= 1}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pt-6 border-t border-slate-100">
        <button
          onClick={addSemester}
          className="w-full sm:w-auto px-4 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl font-medium flex items-center justify-center transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Semester
        </button>
        
        <button
          onClick={calculateCGPA}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm"
        >
          <Calculator className="w-5 h-5 mr-2" /> Calculate CGPA
        </button>
      </div>

      {cgpa !== null && (
        <div className="mt-8 p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-emerald-800 font-medium mb-2">Your Cumulative GPA</h3>
          <div className="text-5xl font-extrabold text-emerald-600 tracking-tight">
            {cgpa.toFixed(2)}
          </div>
          <p className="text-emerald-600/80 text-sm mt-3">
            Based on {semesters.reduce((acc, s) => acc + s.credits, 0)} total credits
          </p>
        </div>
      )}
    </div>
  );
}
