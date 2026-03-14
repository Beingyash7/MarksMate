import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-1 rounded-lg">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg text-gray-900 tracking-tight">MarksMate</span>
            </Link>
            <p className="text-gray-500 text-sm">
              Free academic tools, calculators, and planners for students. No login required.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Tools</h3>
            <ul className="space-y-3">
              <li><Link to="/tools" className="text-sm text-gray-500 hover:text-blue-600">All Tools</Link></li>
              <li><Link to="/category/calculators" className="text-sm text-gray-500 hover:text-blue-600">Calculators</Link></li>
              <li><Link to="/category/planners" className="text-sm text-gray-500 hover:text-blue-600">Planners</Link></li>
              <li><Link to="/category/converters" className="text-sm text-gray-500 hover:text-blue-600">Converters</Link></li>
              <li><Link to="/category/generators" className="text-sm text-gray-500 hover:text-blue-600">Generators</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Popular</h3>
            <ul className="space-y-3">
              <li><Link to="/tool/sgpa-calculator" className="text-sm text-gray-500 hover:text-blue-600">SGPA Calculator</Link></li>
              <li><Link to="/tool/cgpa-calculator" className="text-sm text-gray-500 hover:text-blue-600">CGPA Calculator</Link></li>
              <li><Link to="/tool/attendance-calculator" className="text-sm text-gray-500 hover:text-blue-600">Attendance Calculator</Link></li>
              <li><Link to="/tool/pomodoro-timer" className="text-sm text-gray-500 hover:text-blue-600">Pomodoro Timer</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm text-gray-500 hover:text-blue-600">About Us</Link></li>
              <li><Link to="/privacy" className="text-sm text-gray-500 hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link to="/disclaimer" className="text-sm text-gray-500 hover:text-blue-600">Disclaimer</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-500 hover:text-blue-600">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-100 pt-8">
          <p className="text-base text-gray-400 xl:text-center">
            &copy; {new Date().getFullYear()} MarksMate. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
