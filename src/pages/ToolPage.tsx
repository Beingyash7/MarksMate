import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { tools } from '../data/tools';
import { ArrowLeft } from 'lucide-react';
import React, { lazy, Suspense } from 'react';
import ToolCard from '../components/ToolCard';

// Lazy load tools
const SGPACalculator = lazy(() => import('../tools/SGPACalculator'));
const CGPACalculator = lazy(() => import('../tools/CGPACalculator'));
const AttendanceCalculator = lazy(() => import('../tools/AttendanceCalculator'));
const CGPAToPercentage = lazy(() => import('../tools/CGPAToPercentage'));
const PercentageToCGPA = lazy(() => import('../tools/PercentageToCGPA'));
const StudyPlanner = lazy(() => import('../tools/StudyPlanner'));
const ExamCountdown = lazy(() => import('../tools/ExamCountdown'));
const AssignmentTracker = lazy(() => import('../tools/AssignmentTracker'));
const PomodoroTimer = lazy(() => import('../tools/PomodoroTimer'));
const GPAToPercentage = lazy(() => import('../tools/GPAToPercentage'));
const PercentageToGPA = lazy(() => import('../tools/PercentageToGPA'));
const SummaryGenerator = lazy(() => import('../tools/SummaryGenerator'));

const toolComponents: Record<string, React.LazyExoticComponent<any>> = {
  'sgpa-calculator': SGPACalculator,
  'cgpa-calculator': CGPACalculator,
  'attendance-calculator': AttendanceCalculator,
  'cgpa-to-percentage': CGPAToPercentage,
  'percentage-to-cgpa': PercentageToCGPA,
  'study-planner': StudyPlanner,
  'exam-countdown': ExamCountdown,
  'assignment-tracker': AssignmentTracker,
  'pomodoro-timer': PomodoroTimer,
  'gpa-to-percentage': GPAToPercentage,
  'percentage-to-gpa': PercentageToGPA,
  'summary-generator': SummaryGenerator,
};

export default function ToolPage() {
  const { toolSlug } = useParams<{ toolSlug: string }>();
  const tool = tools.find(t => t.slug === toolSlug);

  if (!tool || !toolSlug) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Tool Not Found</h1>
        <p className="text-slate-500 mb-8">The tool you're looking for doesn't exist.</p>
        <Link to="/" className="text-blue-600 font-medium hover:underline inline-flex items-center">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </div>
    );
  }

  const ToolComponent = toolComponents[toolSlug];
  
  // Find related tools (same category, excluding current tool)
  const relatedTools = tools
    .filter(t => t.category === tool.category && t.id !== tool.id)
    .slice(0, 3);

  const generateSchema = () => {
    const schemas: any[] = [];
    const url = `https://marksmate.com/tool/${tool.slug}`;

    // 1. BreadcrumbList Schema
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://marksmate.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": tool.category.charAt(0).toUpperCase() + tool.category.slice(1),
          "item": `https://marksmate.com/category/${tool.category}`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": tool.title,
          "item": url
        }
      ]
    });

    // 2. WebApplication Schema
    const isCalculator = tool.category === 'calculators' || tool.category === 'converters';
    const isGenerator = tool.category === 'generators';
    
    let applicationCategory = 'EducationalApplication';
    if (isCalculator) applicationCategory = 'CalculatorApplication';
    if (isGenerator) applicationCategory = 'UtilityApplication';

    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": tool.title,
      "description": tool.description,
      "url": url,
      "applicationCategory": applicationCategory,
      "operatingSystem": "All",
      "browserRequirements": "Requires JavaScript",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Free to use",
        "No registration required",
        "Instant results",
        "Mobile friendly"
      ]
    });

    // 3. HowTo Schema
    if (isCalculator) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": `How to use the ${tool.title}`,
        "description": `Step-by-step guide on how to use the ${tool.title} to get accurate results.`,
        "step": [
          {
            "@type": "HowToStep",
            "name": "Enter your data",
            "text": "Input your academic details into the provided fields."
          },
          {
            "@type": "HowToStep",
            "name": "Calculate",
            "text": "Click the calculate or convert button to process your data."
          },
          {
            "@type": "HowToStep",
            "name": "View Results",
            "text": "Instantly view your calculated results and insights."
          }
        ]
      });
    } else if (isGenerator) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": `How to use the ${tool.title}`,
        "description": `Step-by-step guide on how to use the ${tool.title}.`,
        "step": [
          {
            "@type": "HowToStep",
            "name": "Provide Input",
            "text": "Paste or type the content you want to process."
          },
          {
            "@type": "HowToStep",
            "name": "Generate",
            "text": "Click the generate button to create your output."
          },
          {
            "@type": "HowToStep",
            "name": "Copy or Save",
            "text": "Review the generated result and copy it for your use."
          }
        ]
      });
    }

    return JSON.stringify(schemas);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <Helmet>
        <script type="application/ld+json">
          {generateSchema()}
        </script>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link to={`/category/${tool.category}`} className="text-slate-500 hover:text-blue-600 inline-flex items-center text-sm font-medium mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to {tool.category.charAt(0).toUpperCase() + tool.category.slice(1)}
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white p-3 rounded-xl shadow-sm text-blue-600 border border-slate-200">
              <tool.icon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{tool.title}</h1>
              <p className="text-slate-500 mt-1">{tool.description}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-16">
          <Suspense fallback={
            <div className="p-12 text-center text-slate-500">Loading tool...</div>
          }>
            {ToolComponent ? <ToolComponent /> : <div className="p-12 text-center text-slate-500">Tool implementation coming soon.</div>}
          </Suspense>
        </div>

        {/* SEO Keywords Section */}
        {tool.keywords && tool.keywords.length > 0 && (
          <div className="mb-16">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Related Searches</h2>
            <div className="flex flex-wrap gap-2">
              {tool.keywords.map((keyword, index) => (
                <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-600 border border-slate-200">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Related Tools Section for Internal Linking */}
        {relatedTools.length > 0 && (
          <div className="mt-16 pt-8 border-t border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Related Tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTools.map(relatedTool => (
                <ToolCard key={relatedTool.id} tool={relatedTool} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
