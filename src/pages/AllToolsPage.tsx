import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { tools, categories } from '../data/tools';
import ToolCard from '../components/ToolCard';
import { ArrowLeft } from 'lucide-react';

export default function AllToolsPage() {
  const allToolsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "All Academic Tools - MarksMate",
    "description": "Browse all free academic calculators, planners, converters, and generators available on MarksMate.",
    "url": "https://marksmate.com/tools",
    "hasPart": tools.map(tool => ({
      "@type": "WebPage",
      "name": tool.title,
      "url": `https://marksmate.com/tool/${tool.slug}`
    }))
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(allToolsSchema)}
        </script>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link to="/" className="text-slate-500 hover:text-blue-600 inline-flex items-center text-sm font-medium mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">All Tools</h1>
            <p className="text-slate-500 mt-1">Browse our complete collection of free academic tools.</p>
          </div>
        </div>

        {categories.map(category => {
          const categoryTools = tools.filter(t => t.category === category.id);
          if (categoryTools.length === 0) return null;

          return (
            <div key={category.id} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <category.icon className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-900">{category.title}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryTools.map(tool => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
