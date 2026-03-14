import { useState } from 'react';
import { Plus, Trash2, Calculator } from 'lucide-react';
import { cn } from '../lib/utils';

interface Subject {
  id: string;
  credits: number;
  grade: string;
}

const gradePoints: Record<string, number> = {
  'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5, 'P': 4, 'F': 0,
  '10': 10, '9': 9, '8': 8, '7': 7, '6': 6, '5': 5, '4': 4, '0': 0
};

export default function SGPACalculator() {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: '1', credits: 3, grade: 'A' },
    { id: '2', credits: 4, grade: 'B+' },
    { id: '3', credits: 3, grade: 'O' }
  ]);
  const [sgpa, setSgpa] = useState<number | null>(null);

  const addSubject = () => {
    setSubjects([...subjects, { id: Date.now().toString(), credits: 3, grade: 'A' }]);
  };

  const removeSubject = (id: string) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter(s => s.id !== id));
    }
  };

  const updateSubject = (id: string, field: keyof Subject, value: any) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const calculateSGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    subjects.forEach(subject => {
      const points = gradePoints[subject.grade] || 0;
      totalCredits += subject.credits;
      totalPoints += points * subject.credits;
    });

    if (totalCredits > 0) {
      setSgpa(Number((totalPoints / totalCredits).toFixed(2)));
    } else {
      setSgpa(0);
    }
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="space-y-4 mb-8">
        <div className="grid grid-cols-12 gap-4 text-sm font-medium text-slate-500 mb-2 px-2">
          <div className="col-span-5 sm:col-span-6">Subject / Course</div>
          <div className="col-span-3 sm:col-span-2 text-center">Credits</div>
          <div className="col-span-3 sm:col-span-3 text-center">Grade</div>
          <div className="col-span-1"></div>
        </div>

        {subjects.map((subject, index) => (
          <div key={subject.id} className="grid grid-cols-12 gap-2 sm:gap-4 items-center">
            <div className="col-span-5 sm:col-span-6">
              <input
                type="text"
                placeholder={`Subject ${index + 1}`}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
              />
            </div>
            <div className="col-span-3 sm:col-span-2">
              <input
                type="number"
                min="1"
                max="10"
                value={subject.credits}
                onChange={(e) => updateSubject(subject.id, 'credits', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-center"
              />
            </div>
            <div className="col-span-3 sm:col-span-3">
              <select
                value={subject.grade}
                onChange={(e) => updateSubject(subject.id, 'grade', e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors appearance-none text-center"
              >
                <option value="O">O (10)</option>
                <option value="A+">A+ (9)</option>
                <option value="A">A (8)</option>
                <option value="B+">B+ (7)</option>
                <option value="B">B (6)</option>
                <option value="C">C (5)</option>
                <option value="P">P (4)</option>
                <option value="F">F (0)</option>
                <option disabled>---</option>
                <option value="10">10</option>
                <option value="9">9</option>
                <option value="8">8</option>
                <option value="7">7</option>
                <option value="6">6</option>
                <option value="5">5</option>
                <option value="4">4</option>
              </select>
            </div>
            <div className="col-span-1 flex justify-center">
              <button
                onClick={() => removeSubject(subject.id)}
                disabled={subjects.length <= 1}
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
          onClick={addSubject}
          className="w-full sm:w-auto px-4 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl font-medium flex items-center justify-center transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Subject
        </button>
        
        <button
          onClick={calculateSGPA}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm"
        >
          <Calculator className="w-5 h-5 mr-2" /> Calculate SGPA
        </button>
      </div>

      {sgpa !== null && (
        <div className="mt-8 p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-emerald-800 font-medium mb-2">Your Calculated SGPA</h3>
          <div className="text-5xl font-extrabold text-emerald-600 tracking-tight">
            {sgpa.toFixed(2)}
          </div>
          <p className="text-emerald-600/80 text-sm mt-3">
            Based on {subjects.reduce((acc, s) => acc + s.credits, 0)} total credits
          </p>
        </div>
      )}
    </div>
  );
}
