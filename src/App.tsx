/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { tools, categories } from './data/tools';
import Layout from './components/Layout';

// Lazy load pages for better performance (Code Splitting)
const Home = lazy(() => import('./pages/Home'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const ToolPage = lazy(() => import('./pages/ToolPage'));
const AllToolsPage = lazy(() => import('./pages/AllToolsPage'));
const About = lazy(() => import('./pages/About'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const Contact = lazy(() => import('./pages/Contact'));

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function DynamicSEO() {
  const location = useLocation();
  const path = location.pathname;
  const baseUrl = 'https://marksmate.com';
  const currentUrl = `${baseUrl}${path}`;

  let title = 'MarksMate - Free Academic Tools for Students';
  let description = 'Calculate SGPA, CGPA, attendance, and plan your studies with free, fast, and easy-to-use academic tools for students.';
  let keywords = 'free student tools, academic calculators, cgpa calculator, sgpa calculator, study planner, attendance calculator';

  if (path.startsWith('/category/')) {
    const categoryId = path.split('/')[2];
    const category = categories.find(c => c.id === categoryId);
    if (category) {
      title = `${category.title} - MarksMate`;
      description = category.description;
      keywords = `${category.title.toLowerCase()}, student ${category.title.toLowerCase()}, free academic ${category.title.toLowerCase()}`;
    }
  } else if (path.startsWith('/tool/')) {
    const toolSlug = path.split('/')[2];
    const tool = tools.find(t => t.slug === toolSlug);
    if (tool) {
      title = `${tool.title} - Free Online Tool | MarksMate`;
      description = tool.description;
      if (tool.keywords) {
        keywords = tool.keywords.join(', ');
      }
    }
  } else if (path === '/tools') {
    title = 'All Academic Tools - MarksMate';
    description = 'Browse all free academic calculators, planners, converters, and generators available on MarksMate.';
    keywords = 'all student tools, academic tools list, free calculators, study planners, grade converters';
  } else if (path === '/about') {
    title = 'About Us - MarksMate';
    description = 'Learn more about MarksMate, our mission to simplify academic life, and the team behind our free student tools.';
  } else if (path === '/privacy') {
    title = 'Privacy Policy - MarksMate';
    description = 'Read the Privacy Policy for MarksMate. We respect your privacy and do not store your personal academic data.';
  } else if (path === '/disclaimer') {
    title = 'Disclaimer - MarksMate';
    description = 'Read the Disclaimer for MarksMate. Our tools are for informational purposes and should be verified with official university guidelines.';
  } else if (path === '/contact') {
    title = 'Contact Us - MarksMate';
    description = 'Get in touch with the MarksMate team for support, feedback, or feature requests.';
  }

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={currentUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="MarksMate" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      
      {/* Search Engine Crawlers */}
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    </Helmet>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <DynamicSEO />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="tools" element={<AllToolsPage />} />
              <Route path="category/:categoryId" element={<CategoryPage />} />
              <Route path="tool/:toolSlug" element={<ToolPage />} />
              <Route path="about" element={<About />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="disclaimer" element={<Disclaimer />} />
              <Route path="contact" element={<Contact />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </HelmetProvider>
  );
}
