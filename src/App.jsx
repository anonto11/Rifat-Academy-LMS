import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Lazy-loaded pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const SSC2026FreePage = lazy(() => import('./pages/SSC2026FreePage'));
const CoursesPage = lazy(() => import('./pages/CoursesPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const LearningPage = lazy(() => import('./pages/LearningPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const AIChatPage = lazy(() => import('./pages/AIChatPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const ChatroomPage = lazy(() => import('./pages/ChatroomPage'));

/**
 * Loading Spinner — পেজ লোডিং স্পিনার
 */
function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-500 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-slate-400 text-sm">লোড হচ্ছে...</p>
      </div>
    </div>
  );
}

/**
 * App — মেইন অ্যাপ্লিকেশন শেল
 * Layout wrapper with Header + routes + Footer
 */
export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ScrollToTop />
      <Routes>
        {/* Immersive pages — no Header/Footer */}
        <Route path="/learning" element={<LearningPage />} />
        <Route path="/chatroom" element={<ChatroomPage />} />

        {/* Standard layout pages */}
        <Route
          path="*"
          element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/ssc-2026-free" element={<SSC2026FreePage />} />
                  <Route path="/courses" element={<CoursesPage />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/ai-chat" element={<AIChatPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/account" element={<AccountPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </Suspense>
  );
}
