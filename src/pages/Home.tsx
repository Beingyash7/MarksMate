import { Helmet } from 'react-helmet-async';
import { tools, categories } from '../data/tools';
import ToolCard from '../components/ToolCard';
import SearchBar from '../components/SearchBar';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const popularTools = tools.filter(t => t.isPopular).slice(0, 6);
  const baseUrl = 'https://marksmate.com';
  const logoUrl = `${baseUrl}/logo.svg`;

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "MarksMate",
    "url": baseUrl,
    "description": "Free academic calculators, planners, converters, and generators for students.",
    "publisher": {
      "@type": "Organization",
      "name": "MarksMate",
      "url": baseUrl,
      "logo": {
        "@type": "ImageObject",
        "url": logoUrl
      }
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${baseUrl}/?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MarksMate",
    "url": baseUrl,
    "logo": {
      "@type": "ImageObject",
      "url": logoUrl
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <Helmet>
        <meta property="og:image" content={logoUrl} />
        <meta name="twitter:image" content={logoUrl} />
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
      </Helmet>

      <section className="relative overflow-hidden bg-white border-b border-slate-200">
        <div
          className="absolute inset-0 opacity-40"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at top left, rgba(37,99,235,0.12), transparent 40%), radial-gradient(circle at top right, rgba(14,165,233,0.12), transparent 35%), linear-gradient(180deg, rgba(248,250,252,1) 0%, rgba(255,255,255,1) 100%)',
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Free Academic Tools <br className="hidden sm:block" />
            <span className="text-blue-600">for Students.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Calculate grades, track attendance, and plan your studies with our free online calculators and converters. No login required.
          </p>

          <SearchBar />

          <div className="mt-8 flex flex-wrap justify-center gap-2 text-sm text-slate-500">
            <span className="font-medium mr-2">Popular searches:</span>
            <Link to="/tool/sgpa-calculator" className="hover:text-blue-600 transition-colors">SGPA</Link>
            <span>&bull;</span>
            <Link to="/tool/attendance-calculator" className="hover:text-blue-600 transition-colors">Attendance</Link>
            <span>&bull;</span>
            <Link to="/tool/pomodoro-timer" className="hover:text-blue-600 transition-colors">Pomodoro</Link>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Most Popular Tools</h2>
            <p className="text-slate-500 mt-1">The tools students use every day.</p>
          </div>
          <Link to="/tools" className="hidden sm:flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors">
            View all tools <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Explore by Category</h2>
            <p className="text-slate-500 mt-2">Find exactly what you need for your studies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map(category => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className="group bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-sm text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{category.title}</h3>
                  <p className="text-slate-500 text-sm">{category.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-12">Why use MarksMate?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Lightning Fast</h3>
            <p className="text-slate-500">Everything runs directly in your browser. No waiting for servers, no loading screens.</p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">100% Private</h3>
            <p className="text-slate-500">We don't store your grades or personal data. Your academic information stays on your device.</p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-4">🆓</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Always Free</h3>
            <p className="text-slate-500">No premium tiers, no hidden fees, no login walls. Just free tools for students.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
