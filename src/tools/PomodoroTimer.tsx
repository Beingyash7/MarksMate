import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { cn } from '../lib/utils';

type TimerMode = 'work' | 'shortBreak' | 'longBreak';

const MODES = {
  work: { label: 'Focus', minutes: 25, color: 'bg-rose-500', lightColor: 'bg-rose-50', textColor: 'text-rose-600', icon: Brain },
  shortBreak: { label: 'Short Break', minutes: 5, color: 'bg-emerald-500', lightColor: 'bg-emerald-50', textColor: 'text-emerald-600', icon: Coffee },
  longBreak: { label: 'Long Break', minutes: 15, color: 'bg-blue-500', lightColor: 'bg-blue-50', textColor: 'text-blue-600', icon: Coffee },
};

export default function PomodoroTimer() {
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(MODES.work.minutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      audioRef.current?.play().catch(e => console.log('Audio play failed:', e));
      
      if (mode === 'work') {
        const newCycles = cycles + 1;
        setCycles(newCycles);
        if (newCycles % 4 === 0) {
          switchMode('longBreak');
        } else {
          switchMode('shortBreak');
        }
      } else {
        switchMode('work');
      }
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, cycles]);

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setTimeLeft(MODES[newMode].minutes * 60);
    setIsActive(false);
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODES[mode].minutes * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentMode = MODES[mode];
  const Icon = currentMode.icon;
  const progress = ((currentMode.minutes * 60 - timeLeft) / (currentMode.minutes * 60)) * 100;

  return (
    <div className="p-6 sm:p-12 flex flex-col items-center">
      <div className="flex gap-2 sm:gap-4 mb-10 bg-slate-100 p-1.5 rounded-2xl">
        {(Object.keys(MODES) as TimerMode[]).map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className={cn(
              "px-4 sm:px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200",
              mode === m 
                ? "bg-white text-slate-900 shadow-sm" 
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
            )}
          >
            {MODES[m].label}
          </button>
        ))}
      </div>

      <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center mb-12">
        {/* Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
          <circle
            className="text-slate-100 stroke-current"
            strokeWidth="4"
            cx="50"
            cy="50"
            r="48"
            fill="transparent"
          />
          <circle
            className={cn("stroke-current transition-all duration-1000 ease-linear", currentMode.textColor)}
            strokeWidth="4"
            strokeLinecap="round"
            cx="50"
            cy="50"
            r="48"
            fill="transparent"
            strokeDasharray={`${progress * 3.01} 301`}
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center">
          <div className={cn("p-3 rounded-2xl mb-4", currentMode.lightColor, currentMode.textColor)}>
            <Icon className="w-8 h-8" />
          </div>
          <div className="text-6xl sm:text-7xl font-extrabold text-slate-900 tracking-tighter tabular-nums">
            {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={toggleTimer}
          className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition-transform hover:scale-105 active:scale-95",
            currentMode.color
          )}
        >
          {isActive ? <Pause className="w-8 h-8" fill="currentColor" /> : <Play className="w-8 h-8 ml-1" fill="currentColor" />}
        </button>
        
        <button
          onClick={resetTimer}
          className="w-14 h-14 rounded-full flex items-center justify-center bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
          title="Reset Timer"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
      </div>

      <div className="mt-12 text-center">
        <p className="text-slate-500 font-medium">
          Completed Cycles: <span className="text-slate-900 font-bold">{cycles}</span>
        </p>
      </div>
    </div>
  );
}
