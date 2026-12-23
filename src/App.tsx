
import { Suspense, lazy, useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import { supabase } from './lib/supabase'
import { ThemeProvider } from './lib/theme'

// Public website components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import ServicesCreative from './components/ServicesCreative'
import CreativeScroll from './components/CreativeScroll'
import LeadBand, { MobileLeadBar } from './components/LeadCTA'

// Public website pages
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import AIVideoProductionPage from './pages/AIVideoProductionPage'
import ServiceLandingPage from './pages/ServiceLandingPage'
import { BlogIndexPage, BlogPostPage } from './pages/BlogPage'
import PortfolioPage from './pages/PortfolioPage'
import ProjectDetailsPage from './pages/ProjectDetailsPage'
import ContactPage from './pages/ContactPage'
import BookShootPage from './pages/BookShootPage'
import PackagesPage from './pages/PackagesPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsOfServicePage from './pages/TermsOfServicePage'

// Admin pages
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'))
const AdminRegistrationPage = lazy(() => import('./pages/AdminRegistrationPage'))
const AdminResetPasswordPage = lazy(() => import('./pages/AdminResetPasswordPage'))
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'))
const AdminEnquiriesPage = lazy(() => import('./pages/AdminEnquiriesPage'))
const AdminProjectsPage = lazy(() => import('./pages/AdminProjectsPage'))
const AdminPortfolioPage = lazy(() => import('./pages/AdminPortfolioPage'))
const AdminTestimonialsPage = lazy(() => import('./pages/AdminTestimonialsPage'))
const AdminServicesPage = lazy(() => import('./pages/AdminServicesPage'))
const AdminTeamPage = lazy(() => import('./pages/AdminTeamPage'))
const AdminAIAssistantPage = lazy(() => import('./pages/AdminAIAssistantPage'))
const AdminHomepageContentPage = lazy(() => import('./pages/AdminHomepageContentPage'))

// HOME PAGE
function HomePage() {
  // Guided-journey dashboard first, then the services creative band.
  // Everything else lives on its own page, one tap away.
  return (
    <>
      <Hero />
      <ServicesCreative />
    </>
  )
}

// PUBLIC WEBSITE LAYOUT
function PublicWebsite() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const elementId = location.hash.replace('#', '')
      setTimeout(() => {
        document.getElementById(elementId)?.scrollIntoView({
          behavior: 'smooth',
        })
      }, 300)
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }
  }, [location.pathname, location.hash])

  return (
    <ThemeProvider>
    <div className="mz-public min-h-screen pb-24 lg:pb-0">
      <CreativeScroll />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/ai-media-production" element={<AIVideoProductionPage />} />
          <Route path="/services/ai-video-production" element={<Navigate to="/services/ai-media-production" replace />} />
          <Route path="/services/:slug" element={<ServiceLandingPage />} />
          <Route path="/blog" element={<BlogIndexPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/work" element={<Navigate to="/portfolio" replace />} />
          <Route path="/book-a-shoot" element={<BookShootPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/portfolio/:slug" element={<ProjectDetailsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      {location.pathname !== '/contact' && location.pathname !== '/' && <LeadBand final />}
      <Footer />
      <MobileLeadBar />
    </div>
    </ThemeProvider>
  )
}

// ADMIN ACCESS GUARD
function AdminAccessGuard({
  children,
  allowedRoles,
}: {
  children: React.ReactNode
  allowedRoles?: string[]
}) {
  const [checking, setChecking] = useState(true)
  const [allowed, setAllowed] = useState(false)

  const navigate = useNavigate()
  const allowedRoleKey = allowedRoles?.join('|') ?? ''

  useEffect(() => {
    let active = true

    const checkAccess = async () => {
      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser()

        if (authError || !user) {
          navigate('/admin/login', { replace: true })
          return
        }

        const { data: adminData, error: adminError } = await supabase
          .from('admin_users')
          .select('role')
          .eq('user_id', user.id)
          .maybeSingle()

        if (adminError || !adminData?.role) {
          await supabase.auth.signOut()
          navigate('/admin/login', { replace: true })
          return
        }

        const userRole = String(adminData.role).toLowerCase()

        const { data: profileData, error: profileError } = await supabase
          .from('team_profiles')
          .select('profile_completed')
          .eq('user_id', user.id)
          .maybeSingle()

        if (profileError || !profileData?.profile_completed) {
          navigate('/admin/register', { replace: true })
          return
        }

        const roles = allowedRoleKey
          ? allowedRoleKey.split('|')
          : null

        if (roles && !roles.includes(userRole)) {
          navigate('/admin', { replace: true })
          return
        }

        if (active) {
          setAllowed(true)
        }
      } catch (error) {
        console.error('Admin access check failed:', error)
        navigate('/admin/login', { replace: true })
      } finally {
        if (active) {
          setChecking(false)
        }
      }
    }

    checkAccess()

    return () => {
      active = false
    }
  }, [navigate, allowedRoleKey])

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#111111] text-white">
        <p>Checking access...</p>
      </div>
    )
  }

  if (!allowed) {
    return null
  }

  return <>{children}</>
}

// MAIN APP
function App() {
  useEffect(() => {
    const isAdmin = window.location.pathname.startsWith('/admin')
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (isAdmin) {
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'robots'
        document.head.appendChild(meta)
      }
      meta.content = 'noindex, nofollow'
    } else if (meta) {
      meta.remove()
    }
  }, [])

  return (
    <BrowserRouter>
      <Suspense fallback={<div className="grid min-h-screen place-items-center">Loading…</div>}>
      <Routes>
        {/* Admin authentication pages */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/register" element={<AdminRegistrationPage />} />
        <Route path="/admin/reset-password" element={<AdminResetPasswordPage />} />

        {/* Complete Homepage CMS: Owner, Admin and Editor */}
        <Route
          path="/admin/cms/homepage-content"
          element={
            <AdminAccessGuard allowedRoles={['owner', 'admin', 'editor']}>
              <AdminHomepageContentPage />
            </AdminAccessGuard>
          }
        />

        {/* Expert AI Website Manager: Owner only */}
        <Route
          path="/admin/ai-assistant"
          element={
            <AdminAccessGuard allowedRoles={['owner']}>
              <AdminAIAssistantPage />
            </AdminAccessGuard>
          }
        />

        {/* Enquiries: Owner + Admin */}
        <Route
          path="/admin/enquiries"
          element={
            <AdminAccessGuard allowedRoles={['owner', 'admin']}>
              <AdminEnquiriesPage />
            </AdminAccessGuard>
          }
        />

        {/* Portfolio uploads: Owner only */}
        <Route
          path="/admin/portfolio"
          element={
            <AdminAccessGuard allowedRoles={['owner']}>
              <AdminPortfolioPage />
            </AdminAccessGuard>
          }
        />

        {/* Projects: All roles */}
        <Route
          path="/admin/projects"
          element={
            <AdminAccessGuard
              allowedRoles={['owner', 'admin', 'editor', 'producer']}
            >
              <AdminProjectsPage />
            </AdminAccessGuard>
          }
        />

        {/* Testimonials: Owner + Admin + Editor */}
        <Route
          path="/admin/testimonials"
          element={
            <AdminAccessGuard allowedRoles={['owner', 'admin', 'editor']}>
              <AdminTestimonialsPage />
            </AdminAccessGuard>
          }
        />

        {/* Services: Owner + Admin + Editor */}
        <Route
          path="/admin/services"
          element={
            <AdminAccessGuard allowedRoles={['owner', 'admin', 'editor']}>
              <AdminServicesPage />
            </AdminAccessGuard>
          }
        />

        {/* Team Management: Owner only */}
        <Route
          path="/admin/team"
          element={
            <AdminAccessGuard allowedRoles={['owner']}>
              <AdminTeamPage />
            </AdminAccessGuard>
          }
        />

        {/* Dashboard: All authorized roles */}
        <Route
          path="/admin"
          element={
            <AdminAccessGuard>
              <AdminDashboardPage />
            </AdminAccessGuard>
          }
        />

        {/* Unknown admin routes */}
        <Route path="/admin/*" element={<Navigate to="/admin" replace />} />

        {/* Public website */}
        <Route path="/*" element={<PublicWebsite />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
