import { Calculator, Calendar, Clock, FileText, Percent, Timer, BookOpen, CheckSquare, ListTodo, GraduationCap, ArrowRightLeft, PenTool } from 'lucide-react';

export type ToolCategory = 'calculators' | 'planners' | 'converters' | 'generators';

export interface Tool {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: ToolCategory;
  icon: any; // Lucide icon
  isPopular?: boolean;
  keywords?: string[];
}

export const tools: Tool[] = [
  {
    id: 'sgpa-calculator',
    title: 'SGPA Calculator',
    slug: 'sgpa-calculator',
    description: 'Calculate your Semester Grade Point Average (SGPA) quickly and accurately online. Free SGPA calculator for engineering and college students.',
    category: 'calculators',
    icon: Calculator,
    isPopular: true,
    keywords: ['sgpa calculator', 'semester grade point average', 'college gpa calculator', 'engineering sgpa', 'calculate sgpa online', 'university sgpa calculator', 'sgpa to percentage calculator', 'btech sgpa calculator', 'sgpa calculator with credits', 'semester marks calculator', 'sgpa finder']
  },
  {
    id: 'cgpa-calculator',
    title: 'CGPA Calculator',
    slug: 'cgpa-calculator',
    description: 'Calculate your Cumulative Grade Point Average (CGPA) across multiple semesters. Free online CGPA calculator for university students.',
    category: 'calculators',
    icon: GraduationCap,
    isPopular: true,
    keywords: ['cgpa calculator', 'cumulative grade point average', 'calculate cgpa', 'college cgpa calculator', 'cgpa to percentage', 'overall gpa calculator', 'cgpa calculator engineering', 'cumulative gpa calculator', 'cgpa calculator with credits', 'btech cgpa calculator', 'calculate my cgpa']
  },
  {
    id: 'attendance-calculator',
    title: 'Attendance Calculator',
    slug: 'attendance-calculator',
    description: 'Find out how many classes you need to attend to reach your target attendance percentage. Free online attendance tracker and calculator.',
    category: 'calculators',
    icon: CheckSquare,
    isPopular: true,
    keywords: ['attendance calculator', 'college attendance', 'bunk calculator', 'attendance percentage calculator', 'how many classes can i miss', 'student attendance tracker', 'attendance shortage calculator', 'class attendance tracker', 'bunking calculator', 'college attendance manager', 'minimum attendance calculator']
  },
  {
    id: 'cgpa-to-percentage',
    title: 'CGPA to Percentage',
    slug: 'cgpa-to-percentage',
    description: 'Convert your CGPA to a percentage based on standard Indian university formulas. Quick, free, and accurate CGPA to percentage converter.',
    category: 'converters',
    icon: ArrowRightLeft,
    keywords: ['cgpa to percentage', 'convert cgpa to percentage', 'cgpa percentage calculator', 'engineering cgpa to percentage', 'cgpa to marks converter', 'cgpa to percentage conversion formula', '10 point cgpa to percentage', 'cbse cgpa to percentage', 'mumbai university cgpa to percentage', 'vtu cgpa to percentage']
  },
  {
    id: 'percentage-to-cgpa',
    title: 'Percentage to CGPA',
    slug: 'percentage-to-cgpa',
    description: 'Convert your percentage marks to CGPA easily. Free online percentage to CGPA converter for students and graduates.',
    category: 'converters',
    icon: Percent,
    keywords: ['percentage to cgpa', 'convert percentage to cgpa', 'percentage to cgpa calculator', 'marks to cgpa converter', 'percentage to grade point', 'percentage to 10 point cgpa', 'convert marks to cgpa', 'percentage to cgpa conversion', 'percentage to grade calculator']
  },
  {
    id: 'study-planner',
    title: 'Study Planner',
    slug: 'study-planner',
    description: 'Create a personalized study schedule based on your subjects and available time. Free online study planner and timetable maker.',
    category: 'planners',
    icon: Calendar,
    keywords: ['study planner', 'student timetable maker', 'study schedule generator', 'exam planner', 'daily study routine', 'revision timetable', 'free study planner app', 'student planner online', 'weekly study schedule', 'timetable creator for students', 'academic planner']
  },
  {
    id: 'exam-countdown',
    title: 'Exam Countdown',
    slug: 'exam-countdown',
    description: 'Track the days, hours, and minutes until your upcoming exams. Free online exam countdown timer to keep you focused and prepared.',
    category: 'planners',
    icon: Clock,
    keywords: ['exam countdown', 'test countdown timer', 'days until exam', 'exam timer', 'study countdown', 'countdown clock for students', 'board exam countdown', 'final exam countdown', 'countdown widget for exams', 'days left for exam', 'exam date tracker']
  },
  {
    id: 'assignment-tracker',
    title: 'Assignment Tracker',
    slug: 'assignment-tracker',
    description: 'Keep track of your assignment deadlines and manage your workload effectively. Free online homework and task tracker for students.',
    category: 'planners',
    icon: ListTodo,
    keywords: ['assignment tracker', 'homework tracker', 'student task manager', 'deadline tracker', 'college assignment planner', 'project deadline tracker', 'assignment deadline tracker', 'homework planner', 'student assignment manager', 'due date tracker', 'assignment reminder']
  },
  {
    id: 'pomodoro-timer',
    title: 'Pomodoro Timer',
    slug: 'pomodoro-timer',
    description: 'Boost your productivity with the Pomodoro technique (25min work, 5min break). Free online focus timer for studying and deep work.',
    category: 'planners',
    icon: Timer,
    isPopular: true,
    keywords: ['pomodoro timer', 'study timer', '25 minute timer', 'tomato timer', 'focus timer for students', 'productivity timer online', 'pomodoro technique timer', '50 10 pomodoro timer', 'custom pomodoro timer', 'study break timer', 'adhd study timer']
  },
  {
    id: 'gpa-to-percentage',
    title: 'GPA to Percentage',
    slug: 'gpa-to-percentage',
    description: 'Convert a 4.0 scale GPA to a percentage. Free online GPA to percentage calculator for high school and college students.',
    category: 'converters',
    icon: ArrowRightLeft,
    keywords: ['gpa to percentage', '4.0 gpa to percentage', 'convert gpa to percent', 'gpa percentage calculator', 'high school gpa to percentage', 'gpa to percentage conversion', 'us gpa to percentage', 'convert 4.0 gpa to 100 scale', 'gpa to percent calculator']
  },
  {
    id: 'percentage-to-gpa',
    title: 'Percentage to GPA',
    slug: 'percentage-to-gpa',
    description: 'Convert your percentage to a 4.0 scale GPA. Free online percentage to GPA converter for international university applications.',
    category: 'converters',
    icon: Percent,
    keywords: ['percentage to gpa', 'convert percentage to 4.0 gpa', 'percentage to gpa calculator', 'marks to gpa converter', 'indian percentage to us gpa', 'percentage to 4.0 gpa converter', 'indian marks to us gpa', 'percentage to gpa conversion table', 'study abroad gpa calculator']
  },
  {
    id: 'summary-generator',
    title: 'Summary Generator',
    slug: 'summary-generator',
    description: 'Generate quick summaries of long texts or study notes. Free online text summarizer tool to help you study faster and smarter.',
    category: 'generators',
    icon: FileText,
    keywords: ['summary generator', 'text summarizer', 'auto summarize', 'study notes summarizer', 'paragraph summarizer', 'free summarizing tool', 'ai text summarizer', 'article summarizer', 'tldr generator', 'essay summarizer', 'book summary generator', 'summarize this text']
  }
];

export const categories = [
  { id: 'calculators', title: 'Calculators', description: 'Academic calculators for SGPA, CGPA, and attendance.', icon: Calculator },
  { id: 'planners', title: 'Planners & Trackers', description: 'Organize your study schedule, exams, and assignments.', icon: Calendar },
  { id: 'converters', title: 'Converters', description: 'Convert between CGPA, GPA, and percentages.', icon: ArrowRightLeft },
  { id: 'generators', title: 'Generators', description: 'Generate summaries and study materials.', icon: PenTool },
];
