import { useState } from 'react';
import { Calendar, Plus, Trash2 } from 'lucide-react';

interface StudySubject {
  id: string;
  name: string;
  difficulty: 'High' | 'Medium' | 'Low';
  hoursNeeded: number;
}

export default function StudyPlanner() {
  const [subjects, setSubjects] = useState<StudySubject[]>([
    { id: '1', name: 'Mathematics', difficulty: 'High', hoursNeeded: 10 },
    { id: '2', name: 'Physics', difficulty: 'Medium', hoursNeeded: 8 },
  ]);
  const [daysAvailable, setDaysAvailable] = useState<number | ''>(7);
  const [hoursPerDay, setHoursPerDay] = useState<number | ''>(4);
  const [plan, setPlan] = useState<{ subject: string; hours: number; percentage: number }[] | null>(null);

  const addSubject = () => {
    setSubjects([...subjects, { id: Date.now().toString(), name: '', difficulty: 'Medium', hoursNeeded: 5 }]);
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const updateSubject = (id: string, field: keyof StudySubject, value: any) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const generatePlan = () => {
    if (daysAvailable === '' || hoursPerDay === '') return;
    
    const totalAvailableHours = Number(daysAvailable) * Number(hoursPerDay);
    let totalNeededHours = 0;
    
    // Calculate total needed hours with difficulty weights
    const weightedSubjects = subjects.map(sub => {
      let weight = 1;
      if (sub.difficulty === 'High') weight = 1.5;
      if (sub.difficulty === 'Low') weight = 0.8;
      
      const weightedHours = sub.hoursNeeded * weight;
      totalNeededHours += weightedHours;
      return { ...sub, weightedHours };
    });

    if (totalNeededHours === 0) {
      alert("Please add subjects with hours needed.");
      return;
    }

    // Distribute available hours proportionally
    const generatedPlan = weightedSubjects.map(sub => {
      const allocatedHours = (sub.weightedHours / totalNeededHours) * totalAvailableHours;
      return {
        subject: sub.name || 'Unnamed Subject',
        hours: Number(allocatedHours.toFixed(1)),
        percentage: Number(((allocatedHours / totalAvailableHours) * 100).toFixed(1))
      };
    });

    setPlan(generatedPlan.sort((a, b) => b.hours - a.hours));
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Days Available to Study</label>
          <input
            type="number"
            min="1"
            value={daysAvailable}
            onChange={(e) => setDaysAvailable(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
            placeholder="e.g., 7"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Hours Per Day</label>
          <input
            type="number"
            min="1"
            max="24"
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
            placeholder="e.g., 4"
          />
        </div>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Subjects</h3>
          <button
            onClick={addSubject}
            className="text-sm px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg font-medium flex items-center transition-colors"
          >
            <Plus className="w-4 h-4 mr-1" /> Add
          </button>
        </div>

        {subjects.map((subject, index) => (
          <div key={subject.id} className="grid grid-cols-12 gap-2 sm:gap-4 items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div className="col-span-12 sm:col-span-5">
              <input
                type="text"
                placeholder="Subject Name"
                value={subject.name}
                onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              />
            </div>
            <div className="col-span-6 sm:col-span-3">
              <select
                value={subject.difficulty}
                onChange={(e) => updateSubject(subject.id, 'difficulty', e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors appearance-none"
              >
                <option value="High">Hard</option>
                <option value="Medium">Medium</option>
                <option value="Low">Easy</option>
              </select>
            </div>
            <div className="col-span-4 sm:col-span-3">
              <input
                type="number"
                min="1"
                placeholder="Hours"
                value={subject.hoursNeeded || ''}
                onChange={(e) => updateSubject(subject.id, 'hoursNeeded', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              />
            </div>
            <div className="col-span-2 sm:col-span-1 flex justify-center">
              <button
                onClick={() => removeSubject(subject.id)}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-6 border-t border-slate-100">
        <button
          onClick={generatePlan}
          className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm"
        >
          <Calendar className="w-5 h-5 mr-2" /> Generate Study Plan
        </button>
      </div>

      {plan && (
        <div className="mt-8 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Your Recommended Study Plan</h3>
          
          <div className="space-y-4">
            {plan.map((item, index) => (
              <div key={index} className="relative">
                <div className="flex justify-between items-end mb-1">
                  <span className="font-medium text-slate-800">{item.subject}</span>
                  <span className="text-sm font-semibold text-blue-600">{item.hours} hrs total</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div 
                    className="bg-blue-500 h-2.5 rounded-full" 
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <div className="text-xs text-slate-500 mt-1 text-right">
                  {item.percentage}% of your time
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-100 text-center text-sm text-slate-600">
            Total study time: <span className="font-bold text-slate-900">{Number(daysAvailable) * Number(hoursPerDay)} hours</span> over {daysAvailable} days.
          </div>
        </div>
      )}
    </div>
  );
}
