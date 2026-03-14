import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { cn } from '../lib/utils';

interface Assignment {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
}

export default function AssignmentTracker() {
  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const saved = localStorage.getItem('marksmate_assignments');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');

  useEffect(() => {
    localStorage.setItem('marksmate_assignments', JSON.stringify(assignments));
  }, [assignments]);

  const addAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate) return;

    setAssignments([
      ...assignments,
      {
        id: Date.now().toString(),
        title: newTitle.trim(),
        dueDate: newDate,
        completed: false,
      }
    ].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()));

    setNewTitle('');
    setNewDate('');
  };

  const toggleComplete = (id: string) => {
    setAssignments(assignments.map(a => 
      a.id === id ? { ...a, completed: !a.completed } : a
    ));
  };

  const deleteAssignment = (id: string) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  const getStatusColor = (dueDate: string, completed: boolean) => {
    if (completed) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    
    const daysLeft = differenceInDays(new Date(dueDate), new Date());
    if (daysLeft < 0) return 'text-rose-600 bg-rose-50 border-rose-200';
    if (daysLeft <= 2) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-blue-600 bg-blue-50 border-blue-200';
  };

  const getStatusText = (dueDate: string, completed: boolean) => {
    if (completed) return 'Completed';
    
    const daysLeft = differenceInDays(new Date(dueDate), new Date());
    if (daysLeft < 0) return 'Overdue';
    if (daysLeft === 0) return 'Due Today';
    if (daysLeft === 1) return 'Due Tomorrow';
    return `Due in ${daysLeft} days`;
  };

  return (
    <div className="p-6 sm:p-8">
      <form onSubmit={addAssignment} className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Assignment title..."
          className="flex-grow px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
          required
        />
        <input
          type="date"
          value={newDate}
          onChange={(e) => setNewDate(e.target.value)}
          className="sm:w-48 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
          required
        />
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm whitespace-nowrap"
        >
          <Plus className="w-5 h-5 mr-2" /> Add
        </button>
      </form>

      <div className="space-y-3">
        {assignments.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 border border-slate-100 rounded-2xl border-dashed">
            <p className="text-slate-500">No assignments yet. Add one above!</p>
          </div>
        ) : (
          assignments.map((assignment) => (
            <div 
              key={assignment.id} 
              className={cn(
                "flex items-center justify-between p-4 rounded-xl border transition-all duration-200",
                assignment.completed ? "bg-slate-50 border-slate-200 opacity-75" : "bg-white border-slate-200 shadow-sm hover:border-blue-300"
              )}
            >
              <div className="flex items-center gap-4 overflow-hidden">
                <button 
                  onClick={() => toggleComplete(assignment.id)}
                  className="flex-shrink-0 text-slate-400 hover:text-blue-600 transition-colors focus:outline-none"
                >
                  {assignment.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  ) : (
                    <Circle className="w-6 h-6" />
                  )}
                </button>
                <div className="min-w-0">
                  <h4 className={cn(
                    "font-medium text-slate-900 truncate",
                    assignment.completed && "line-through text-slate-500"
                  )}>
                    {assignment.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500">
                      {format(new Date(assignment.dueDate), 'MMM d, yyyy')}
                    </span>
                    <span className={cn(
                      "text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider",
                      getStatusColor(assignment.dueDate, assignment.completed)
                    )}>
                      {getStatusText(assignment.dueDate, assignment.completed)}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => deleteAssignment(assignment.id)}
                className="flex-shrink-0 p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors ml-4"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
