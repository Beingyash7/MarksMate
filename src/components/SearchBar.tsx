import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { tools } from '../data/tools';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof tools>([]);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    if (value.trim().length > 1) {
      const filtered = tools.filter(tool => 
        tool.title.toLowerCase().includes(value.toLowerCase()) ||
        tool.description.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5);
      setResults(filtered);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  };

  const handleSelect = (slug: string) => {
    navigate(`/tool/${slug}`);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          aria-label="Search for tools"
          className="block w-full pl-11 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-lg transition-shadow"
          placeholder="Search for calculators, planners, converters..."
          value={query}
          onChange={handleSearch}
          onFocus={() => query.trim().length > 1 && setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        />
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden z-50">
          <ul className="divide-y divide-slate-100" role="listbox">
            {results.map((tool) => (
              <li key={tool.id} role="option" aria-selected={false}>
                <button
                  aria-label={`Go to ${tool.title}`}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center gap-3 transition-colors"
                  onClick={() => handleSelect(tool.slug)}
                >
                  <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                    <tool.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">{tool.title}</div>
                    <div className="text-xs text-slate-500 line-clamp-1">{tool.description}</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
