import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function ExamCountdown() {
  const [examName, setExamName] = useState('');
  const [examDate, setExamDate] = useState('');
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    if (!examDate) {
      setTimeLeft(null);
      return;
    }

    const calculateTimeLeft = () => {
      const difference = +new Date(examDate) - +new Date();
      let timeLeft = null;

      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }

      setTimeLeft(timeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [examDate]);

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Exam Name</label>
          <input
            type="text"
            value={examName}
            onChange={(e) => setExamName(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg"
            placeholder="e.g., Final Exams"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Exam Date & Time</label>
          <input
            type="datetime-local"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-lg"
          />
        </div>
      </div>

      {examDate && (
        <div className="mt-8 p-6 sm:p-10 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-8">
            {examName ? `Countdown to ${examName}` : 'Exam Countdown'}
          </h3>
          
          {timeLeft ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
                <span className="text-4xl sm:text-5xl font-extrabold text-blue-600 mb-1">{timeLeft.days}</span>
                <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Days</span>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
                <span className="text-4xl sm:text-5xl font-extrabold text-blue-600 mb-1">{timeLeft.hours}</span>
                <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Hours</span>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
                <span className="text-4xl sm:text-5xl font-extrabold text-blue-600 mb-1">{timeLeft.minutes}</span>
                <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Mins</span>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
                <span className="text-4xl sm:text-5xl font-extrabold text-blue-600 mb-1">{timeLeft.seconds}</span>
                <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Secs</span>
              </div>
            </div>
          ) : (
            <div className="text-2xl font-bold text-rose-600 py-8">
              The exam has already started or passed!
            </div>
          )}
          
          <div className="mt-8 text-sm text-slate-500 flex items-center justify-center">
            <Clock className="w-4 h-4 mr-1.5" />
            Target: {new Date(examDate).toLocaleString()}
          </div>
        </div>
      )}
    </div>
  );
}
