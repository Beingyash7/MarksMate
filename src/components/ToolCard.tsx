import React from 'react';
import { Link } from 'react-router-dom';
import { Tool } from '../data/tools';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface ToolCardProps {
  key?: React.Key;
  tool: Tool;
  className?: string;
}

export default function ToolCard({ tool, className }: ToolCardProps) {
  const Icon = tool.icon;
  
  return (
    <Link 
      to={`/tool/${tool.slug}`}
      className={cn(
        "group flex flex-col bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 hover:border-blue-200",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="bg-blue-50 p-3 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
          <Icon className="w-6 h-6" />
        </div>
        {tool.isPopular && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            Popular
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
        {tool.title}
      </h3>
      <p className="text-slate-500 text-sm flex-grow mb-4 line-clamp-2">
        {tool.description}
      </p>
      <div className="flex items-center text-sm font-medium text-blue-600 mt-auto">
        Open Tool
        <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
