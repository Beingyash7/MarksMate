import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const LAST_UPDATED = 'March 14, 2026';

export default function Privacy() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Privacy Policy - MarksMate",
    "description": "Read the Privacy Policy for MarksMate. We respect your privacy and do not store your personal academic data.",
    "url": "https://marksmate.com/privacy"
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      </Helmet>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-6">Privacy Policy</h1>
          
          <div className="prose prose-blue max-w-none text-slate-600 space-y-6">
            <p>Last updated: {LAST_UPDATED}</p>
            
            <p>
              At MarksMate, we take your privacy seriously. This Privacy Policy outlines how we collect, use, and protect your information when you use our website.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4">1. Information We Do Not Collect</h2>
            <p>
              We <strong>do not</strong> collect, store, or transmit any of your personal academic data. When you use our calculators, planners, or converters, all data processing happens locally within your web browser. We do not have access to the grades, attendance records, or study plans you enter.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4">2. Local Storage</h2>
            <p>
              Some of our tools (like the Assignment Tracker) may use your browser's Local Storage to save your data so it remains available when you return to the site. This data never leaves your device and is not accessible by us or any third parties. You can clear this data at any time by clearing your browser's cache and site data.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4">3. Analytics</h2>
            <p>
              We may use basic, privacy-friendly analytics tools to understand how our website is used (e.g., which tools are most popular, page views). This data is aggregated and anonymized, and cannot be used to identify individual users.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4">4. Changes to This Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4">5. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us through our <Link to="/contact" className="text-blue-600 hover:underline">Contact page</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
