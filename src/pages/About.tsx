import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function About() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About MarksMate",
    "description": "Learn more about MarksMate, our mission to simplify academic life, and the team behind our free student tools.",
    "url": "https://marksmate.com/about"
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
          <h1 className="text-3xl font-bold text-slate-900 mb-6">About MarksMate</h1>
          
          <div className="prose prose-blue max-w-none text-slate-600 space-y-6">
            <p>
              Welcome to MarksMate, your ultimate academic companion. We built this platform with a simple mission: to provide students with fast, reliable, and free tools to manage their academic life.
            </p>
            
            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4">Our Mission</h2>
            <p>
              We believe that students already have enough on their plates. Calculating grades, tracking attendance, and planning study schedules shouldn't be a hassle. That's why we created a suite of tools that work instantly in your browser, without requiring you to create an account or pay any fees.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Us?</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>100% Free:</strong> No premium tiers, no hidden costs.</li>
              <li><strong>Privacy First:</strong> We don't store your academic data on our servers. Everything is calculated locally on your device.</li>
              <li><strong>Fast & Easy:</strong> No login required. Just open the tool and get your results instantly.</li>
              <li><strong>Student-Centric:</strong> Designed specifically for the needs of students in India and around the world.</li>
            </ul>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4">Contact Us</h2>
            <p>
              Have a suggestion for a new tool? Found a bug? We'd love to hear from you. Check out our <Link to="/contact" className="text-blue-600 hover:underline">Contact page</Link> to get in touch.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
