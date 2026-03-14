import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { tools, categories } from '../data/tools';
import ToolCard from '../components/ToolCard';
import { ArrowLeft } from 'lucide-react';

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = categories.find(c => c.id === categoryId);
  const categoryTools = tools.filter(t => t.category === categoryId);

  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Category Not Found</h1>
        <p className="text-slate-500 mb-8">The category you're looking for doesn't exist.</p>
        <Link to="/" className="text-blue-600 font-medium hover:underline inline-flex items-center">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </div>
    );
  }

  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${category.title} - MarksMate`,
    "description": category.description,
    "url": `https://marksmate.com/category/${category.id}`,
    "hasPart": categoryTools.map(tool => ({
      "@type": "WebPage",
      "name": tool.title,
      "url": `https://marksmate.com/tool/${tool.slug}`
    }))
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(categorySchema)}
        </script>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link to="/" className="text-slate-500 hover:text-blue-600 inline-flex items-center text-sm font-medium mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white p-3 rounded-xl shadow-sm text-blue-600 border border-slate-200">
              <category.icon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{category.title}</h1>
              <p className="text-slate-500 mt-1">{category.description}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

        {categoryTools.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-500">No tools found in this category yet. Check back later!</p>
          </div>
        )}
      </div>
    </div>
  );
}
