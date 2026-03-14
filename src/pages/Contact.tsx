import { Mail, MessageSquare } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function Contact() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact MarksMate",
    "description": "Get in touch with the MarksMate team for support, feedback, or feature requests.",
    "url": "https://marksmate.com/contact"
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
          <h1 className="text-3xl font-bold text-slate-900 mb-6">Contact Us</h1>
          
          <p className="text-slate-600 mb-8 text-lg">
            Have a question, suggestion, or found a bug? We'd love to hear from you.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex flex-col items-center text-center">
              <div className="bg-white p-3 rounded-full text-blue-600 mb-4 shadow-sm">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Email Us</h3>
              <p className="text-slate-600 text-sm mb-4">For general inquiries, support, or feedback.</p>
              <a href="mailto:support@marksmate.com" className="text-blue-600 font-medium hover:underline">
                support@marksmate.com
              </a>
            </div>

            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 flex flex-col items-center text-center">
              <div className="bg-white p-3 rounded-full text-emerald-600 mb-4 shadow-sm">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Feature Requests</h3>
              <p className="text-slate-600 text-sm mb-4">Want a new calculator or tool added?</p>
              <a href="mailto:ideas@marksmate.com" className="text-emerald-600 font-medium hover:underline">
                ideas@marksmate.com
              </a>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-slate-900 mb-2">Is MarksMate really free?</h3>
                <p className="text-slate-600 text-sm">Yes, 100% free. No hidden fees, no premium tiers, and no login required.</p>
              </div>
              <div>
                <h3 className="font-medium text-slate-900 mb-2">Do you save my grades?</h3>
                <p className="text-slate-600 text-sm">No. All calculations are done locally in your browser. We don't store your academic data on our servers.</p>
              </div>
              <div>
                <h3 className="font-medium text-slate-900 mb-2">Can I request a specific university formula?</h3>
                <p className="text-slate-600 text-sm">Absolutely! Send us an email with the formula and we'll try to add it to our converters.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
