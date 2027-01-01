import React from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';
import Navbar from './components/ui/Navbar';
import BlackFridayBanner from './components/ui/BlackFridayBanner';
import { useBlackFridayOffer } from './utils/useBlackFridayOffer';
import Footer from './components/ui/Footer';
const HomePage = React.lazy(() => import('./pages/HomePage/HomePage'));
const LibraryPage = React.lazy(() => import('./pages/LibraryPage/LibraryPage'));
const MobileLibraryPage = React.lazy(() => import('./pages/MobilePage/MobileLibraryPage'));
const MobilePlayPage = React.lazy(() => import('./pages/MobilePage/MobilePlayPage'));
const FavoritesPage = React.lazy(() => import('./pages/Dashboard/FavoritesPage'));
const ProfilePage = React.lazy(() => import('./pages/Profile/ProfilePage'));
const DashboardLayout = React.lazy(() => import('./pages/Dashboard/DashboardLayout'));
const MCPPage = React.lazy(() => import('./pages/Dashboard/MCPPage'));
const CollectionsPage = React.lazy(() => import('./pages/Dashboard/CollectionsPage'));
const LoginPage = React.lazy(() => import('./pages/Auth/LoginPage'));
const SignupPage = React.lazy(() => import('./pages/Auth/SignupPage'));
const ForgotPassword = React.lazy(() => import('./pages/Auth/ForgotPassword'));
const CliAuthPage = React.lazy(() => import('./pages/Auth/CliAuthPage'));
const McpReviewPage = React.lazy(() => import('./pages/McpReviewPage/McpReviewPage'));
const Scroll3DAnimationPage = React.lazy(() => import('./pages/Components/Scroll3DAnimationPage'));
const ThreeDSliderPage = React.lazy(() => import('./pages/Components/ThreeDSliderPage'));
const PricingPage = React.lazy(() => import('./pages/PricingPage/PricingPage'));
const PrivacyPolicyPage = React.lazy(() => import('./pages/legal/PrivacyPolicyPage'));
const TermsPage = React.lazy(() => import('./pages/legal/TermsPage'));
const PaymentPolicyPage = React.lazy(() => import('./pages/legal/PaymentPolicyPage'));
const CookieSettingsPage = React.lazy(() => import('./pages/legal/CookieSettingsPage'));
const TemplatesPage = React.lazy(() => import('./pages/TemplatesPage/TemplatesPage'));
const BuildWithUIHubPage = React.lazy(() => import('./pages/BuildWithUIHubPage/BuildWithUIHubPage'));
const BuildWithUIHubDetailPage = React.lazy(() => import('./pages/BuildWithUIHubPage/BuildWithUIHubDetailPage'));
const AiToolsPage = React.lazy(() => import('./pages/AiToolsPage/AiToolsPage'));
const AiToolDetailPage = React.lazy(() => import('./pages/AiToolsPage/AiToolDetailPage'));
const TemplateDetailPage = React.lazy(() => import('./pages/TemplatesPage/TemplateDetailPage'));
const SectionScrollPage = React.lazy(() => import('./pages/Components/SectionScrollPage'));
const DotsToSolidTextDemoPage = React.lazy(() => import('./pages/Components/DotsToSolidTextDemoPage'));
const ScrollTextRevealDemoPage = React.lazy(() => import('./pages/Components/ScrollTextRevealDemoPage'));
const ScrollTextWaveDemoPage = React.lazy(() => import('./pages/Components/ScrollTextWaveDemoPage'));
const FormIsTimeDemoPage = React.lazy(() => import('./pages/Components/FormIsTimeDemoPage'));
const KineticTypeDemoPage = React.lazy(() => import('./pages/Components/KineticTypeDemoPage'));
const TextFunnelDemoPage = React.lazy(() => import('./pages/Components/TextFunnelDemoPage'));
const AtelierDriftDemoPage = React.lazy(() => import('./pages/Components/AtelierDriftDemoPage'));
const MostarCinematicScrollDemoPage = React.lazy(() => import('./pages/Components/MostarCinematicScrollDemoPage'));
const AntigravityAnimationDemoPage = React.lazy(() => import('./pages/Components/AntigravityAnimationDemoPage'));
const WaveTunnelDemoPage = React.lazy(() => import('./pages/Components/WaveTunnelDemoPage'));
const SpiderCrawlerDemoPage = React.lazy(() => import('./pages/Components/SpiderCrawlerDemoPage'));
const HexaSphereDemoPage = React.lazy(() => import('./pages/Components/HexaSphereDemoPage'));
const TarsDemoPage = React.lazy(() => import('./pages/Components/TarsDemoPage'));
const SplitOrbDemoPage = React.lazy(() => import('./pages/Components/SplitOrbDemoPage'));
const SegmintDemoPage = React.lazy(() => import('./pages/Components/SegmintDemoPage'));
const HaosDemoPage = React.lazy(() => import('./pages/Components/HaosDemoPage'));
const MentalityDemoPage = React.lazy(() => import('./pages/Components/MentalityDemoPage'));
const InteriorDesignDemoPage = React.lazy(() => import('./pages/Components/InteriorDesignDemoPage'));
const LumosDemoPage = React.lazy(() => import('./pages/Components/LumosDemoPage'));
const LoveAppDemoPage = React.lazy(() => import('./pages/Components/LoveAppDemoPage'));
const HeyoDemoPage = React.lazy(() => import('./pages/Components/HeyoDemoPage'));
const AuCabaretDemoPage = React.lazy(() => import('./pages/Components/AuCabaretDemoPage'));
const DontBeGreedyDemoPage = React.lazy(() => import('./pages/Components/DontBeGreedyDemoPage'));
const PaipaiDemoPage = React.lazy(() => import('./pages/Components/PaipaiDemoPage'));
const LogoHereDemoPage = React.lazy(() => import('./pages/Components/LogoHereDemoPage'));
const SuiOverflowDemoPage = React.lazy(() => import('./pages/Components/SuiOverflowDemoPage'));
const SkyDemoPage = React.lazy(() => import('./pages/Components/SkyDemoPage'));
const MatrixRainDemoPage = React.lazy(() => import('./pages/Components/MatrixRainDemoPage'));
const LightCablesDemoPage = React.lazy(() => import('./pages/Components/LightCablesDemoPage'));
const GlobeDemoPage = React.lazy(() => import('./pages/Components/GlobeDemoPage'));
const UIHubHero24DemoPage = React.lazy(() => import('./pages/Components/UIHubHero24DemoPage'));
const CubeLoadersDemoPage = React.lazy(() => import('./pages/Components/CubeLoadersDemoPage'));
const DemoPage = React.lazy(() => import('./pages/Components/DemoPage'));
const AdminGuard = React.lazy(() => import('./pages/Admin/AdminGuard'));
const AdminLayout = React.lazy(() => import('./pages/Admin/AdminLayout'));
const OverviewPage = React.lazy(() => import('./pages/Admin/OverviewPage'));
const AnalyticsPage = React.lazy(() => import('./pages/Admin/AnalyticsPage'));
const ToolsPage = React.lazy(() => import('./pages/Admin/ToolsPage'));
const PlaygroundPage = React.lazy(() => import('./pages/Admin/PlaygroundPage'));
const ComponentsPage = React.lazy(() => import('./pages/Admin/ComponentsPage'));
const SearchPage = React.lazy(() => import('./pages/Admin/SearchPage'));
const UsersPage = React.lazy(() => import('./pages/Admin/UsersPage'));
const UserDetailPage = React.lazy(() => import('./pages/Admin/UserDetailPage'));
const ApiKeysPage = React.lazy(() => import('./pages/Admin/ApiKeysPage'));
const LogsPage = React.lazy(() => import('./pages/Admin/LogsPage'));
const SecurityPage = React.lazy(() => import('./pages/Admin/SecurityPage'));
const HealthPage = React.lazy(() => import('./pages/Admin/HealthPage'));
const AlertsPage = React.lazy(() => import('./pages/Admin/AlertsPage'));
const LiveActivityPage = React.lazy(() => import('./pages/Admin/LiveActivityPage'));
const AiSearchPage = React.lazy(() => import('./pages/Admin/AiSearchPage'));
const DiagnosticsPage = React.lazy(() => import('./pages/Admin/DiagnosticsPage'));
const FixCenterPage = React.lazy(() => import('./pages/Admin/FixCenterPage'));
const SettingsPage = React.lazy(() => import('./pages/Admin/SettingsPage'));
const AuditPage = React.lazy(() => import('./pages/Admin/AuditPage'));
const ExportPage = React.lazy(() => import('./pages/Admin/ExportPage'));
import ScrollToTop from './components/ui/ScrollToTop';
import CookieBanner from './components/ui/CookieBanner';
import PushNotificationPrompt from './components/ui/PushNotificationPrompt';
import { CookieConsentProvider } from './context/CookieConsentContext';
import { SkeletonProvider } from './context/SkeletonContext';
import { HeroSkeleton } from './components/ui/Skeleton';
import TopLoader from './components/ui/TopLoader';
import { triggerBackgroundComponentSync } from './utils/componentSync';
const CategoryPage = React.lazy(() => import('./pages/Components/CategoryPage'));
const ComponentPage = React.lazy(() => import('./pages/Components/ComponentPage'));
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));
import { RouteSeoGuard } from './components/Seo';
const PreviewCapturePage = React.lazy(() => import('./pages/PreviewCapturePage/PreviewCapturePage'));


// Wrapper: only shows Navbar + Footer on non-library pages
const AppShell = () => {
  const { theme } = useTheme();
  const location = useLocation();

  const initialPathRef = React.useRef(location.pathname);
  const skipBackgroundSync = initialPathRef.current.startsWith('/ai-tools');

  React.useEffect(() => {
    if (!skipBackgroundSync) {
      triggerBackgroundComponentSync();
    }
  }, [skipBackgroundSync]);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  const isComponentRoute = /^\/components\/[^/]+(\/[^/]+)?$/.test(location.pathname);
  const isLibrary = location.pathname.startsWith('/library') || isComponentRoute;
  const isMobileSection = location.pathname.startsWith('/mobile');
  const isMobilePlay = /^\/mobile\/[^/]+\/play\/?$/.test(location.pathname);
  const isDashboard = location.pathname.startsWith('/dashboard');
  const isAdmin = location.pathname.startsWith('/admin');
  const isAuth = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/forgot-password' || location.pathname === '/cli/auth' || location.pathname === '/mcp/auth' || location.pathname.startsWith('/mcp/review/');
  const isDemo = location.pathname.startsWith('/demo');
  const isPreviewCapture = location.pathname === '/preview-capture';
  const isTemplates = location.pathname.startsWith('/templates');
  const isProfile = location.pathname.startsWith('/profile');
  // The Build with UI HUB section and its detail page mirror /templates, footer included.
  const isBuildWithUIHub = location.pathname.startsWith('/build-with-ui-hub');

  const isBlackFridayOfferActive = useBlackFridayOffer();
  const showSiteNav = !isDemo && !isPreviewCapture && !isAdmin && !isMobilePlay && !isAuth;
  const showNavbarPromoOffset = showSiteNav && isBlackFridayOfferActive;

  return (
    <>
      <div className={`min-h-[100dvh] flex flex-col overflow-x-clip transition-colors duration-300 ${
        isLibrary ? 'md:h-[100dvh] md:overflow-hidden' : ''
      } ${isDemo
          ? 'bg-neutral-950 text-white'
          : theme === 'dark'
            ? 'bg-brand-black text-white selection:bg-brand-green selection:text-black'
            : 'bg-[#CFE6F7] text-[#0A0F14] selection:bg-[#5FA3D6] selection:text-white'
        }`}>
        <main className={`flex-1 flex flex-col ${isLibrary ? 'md:h-full md:overflow-hidden min-h-0' : ''}`}>
          <React.Suspense fallback={
            <div className="w-full flex-1 flex flex-col">
              <HeroSkeleton />
            </div>
          }>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<Navigate to="/dashboard/mcp" replace />} />
                <Route path="mcp" element={<MCPPage />} />
                <Route path="collections" element={<CollectionsPage />} />
              </Route>
              <Route path="/mcp" element={<Navigate to="/dashboard/mcp" replace />} />
              <Route path="/admin/mcp" element={<AdminGuard />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<Navigate to="/admin/mcp/overview" replace />} />
                  <Route path="overview" element={<OverviewPage />} />
                  <Route path="activity" element={<LiveActivityPage />} />
                  <Route path="analytics" element={<AnalyticsPage />} />
                  <Route path="search-analytics" element={<AiSearchPage />} />
                  <Route path="tools" element={<ToolsPage />} />
                  <Route path="playground" element={<PlaygroundPage />} />
                  <Route path="components" element={<ComponentsPage />} />
                  <Route path="search" element={<SearchPage />} />
                  <Route path="users" element={<UsersPage />} />
                  <Route path="users/:uid" element={<UserDetailPage />} />
                  <Route path="api-keys" element={<ApiKeysPage />} />
                  <Route path="logs" element={<LogsPage />} />
                  <Route path="security" element={<SecurityPage />} />
                  <Route path="health" element={<HealthPage />} />
                  <Route path="alerts" element={<AlertsPage />} />
                  <Route path="diagnostics" element={<DiagnosticsPage />} />
                  <Route path="fix-center" element={<FixCenterPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                  <Route path="audit" element={<AuditPage />} />
                  <Route path="export" element={<ExportPage />} />
                </Route>
              </Route>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/cli/auth" element={<CliAuthPage />} />
              <Route path="/mcp/auth" element={<CliAuthPage />} />
              <Route path="/mcp/review/:id" element={<McpReviewPage />} />
              <Route path="/demo/3d-scroll-animation" element={<Scroll3DAnimationPage />} />
              <Route path="/demo/3d-slider" element={<ThreeDSliderPage />} />
              <Route path="/demo/section-scroll" element={<SectionScrollPage />} />
              <Route path="/demo/dots-to-solid-text" element={<DotsToSolidTextDemoPage />} />
              <Route path="/demo/scroll-text-reveal" element={<ScrollTextRevealDemoPage />} />
<Route path="/demo/scroll-text-wave" element={<ScrollTextWaveDemoPage />} />
              <Route path="/demo/form-is-time" element={<FormIsTimeDemoPage />} />
              <Route path="/demo/kinetic-type" element={<KineticTypeDemoPage />} />
              <Route path="/demo/text-funnel" element={<TextFunnelDemoPage />} />
              <Route path="/demo/atelier-drift" element={<AtelierDriftDemoPage />} />
              <Route path="/demo/mostar-cinematic-scroll" element={<MostarCinematicScrollDemoPage />} />
              <Route path="/demo/antigravity-animation" element={<AntigravityAnimationDemoPage />} />
              <Route path="/demo/wave-tunnel" element={<WaveTunnelDemoPage />} />
              <Route path="/demo/spider-crawler" element={<SpiderCrawlerDemoPage />} />
              <Route path="/demo/tars-hero-arena" element={<TarsDemoPage />} />
              <Route path="/demo/split-fuzzy-orb" element={<SplitOrbDemoPage />} />
              <Route path="/demo/segmint-2026" element={<SegmintDemoPage />} />
              <Route path="/demo/haos-tech-solutions" element={<HaosDemoPage />} />
              <Route path="/demo/mentality" element={<MentalityDemoPage />} />
              <Route path="/demo/interior-design" element={<InteriorDesignDemoPage />} />
              <Route path="/demo/lumos" element={<LumosDemoPage />} />
              <Route path="/demo/loveapp-hero" element={<LoveAppDemoPage />} />
              <Route path="/demo/heyo-agency-cta" element={<HeyoDemoPage />} />
              <Route path="/demo/me-019-au-cabaret" element={<AuCabaretDemoPage />} />
              <Route path="/demo/dont-be-greedy" element={<DontBeGreedyDemoPage />} />
              <Route path="/demo/paipai-kuaishou" element={<PaipaiDemoPage />} />
              <Route path="/demo/logo-here" element={<LogoHereDemoPage />} />
              <Route path="/demo/sui-overflow" element={<SuiOverflowDemoPage />} />
              <Route path="/demo/sky" element={<SkyDemoPage />} />
              <Route path="/demo/matrix-rain" element={<MatrixRainDemoPage />} />
              <Route path="/demo/light-cables" element={<LightCablesDemoPage />} />
              <Route path="/demo/globe" element={<GlobeDemoPage />} />
              <Route path="/demo/originkit-hero-24" element={<UIHubHero24DemoPage />} />
              <Route path="/demo/cube-loaders" element={<CubeLoadersDemoPage />} />
              <Route path="/demo/hexa-sphere" element={<HexaSphereDemoPage />} />
              <Route path="/demo/:id" element={<DemoPage />} />
              <Route path="/ai-tools" element={<AiToolsPage />} />
              <Route path="/ai-tools/:slug" element={<AiToolDetailPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/payment-policy" element={<PaymentPolicyPage />} />
              <Route path="/cookies" element={<CookieSettingsPage />} />
              <Route path="/templates" element={<TemplatesPage />} />
              <Route path="/mobile" element={<MobileLibraryPage />} />
              <Route path="/mobile/:id/play" element={<MobilePlayPage />} />
              <Route path="/mobile/:id" element={<MobileLibraryPage />} />
              <Route path="/templates/:id" element={<TemplateDetailPage />} />
              <Route path="/build-with-ui-hub" element={<BuildWithUIHubPage />} />
              <Route path="/build-with-ui-hub/:slug" element={<BuildWithUIHubDetailPage />} />
<Route path="/preview-capture" element={<PreviewCapturePage />} />
              <Route path="/components/:category" element={<CategoryPage />} />
              <Route path="/components/:category/:slug" element={<ComponentPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </React.Suspense>
        </main>

        {!isLibrary && !isMobileSection && !isAuth && !isDemo && !isPreviewCapture && !isDashboard && !isAdmin && !isTemplates && !isBuildWithUIHub && !isProfile && <Footer />}
      </div>

      <TopLoader />
      {isBlackFridayOfferActive && !isMobilePlay && <BlackFridayBanner />}
      {showSiteNav && <Navbar hasPromoBanner={showNavbarPromoOffset} />}
      {!isLibrary && !isMobileSection && <ScrollToTop />}
            <RouteSeoGuard />
      {!isMobilePlay && <CookieBanner />}
      {!isMobilePlay && <PushNotificationPrompt />}
    </>
  );
};

import SmoothScroll from './components/ui/SmoothScroll';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <BrowserRouter>
      <CookieConsentProvider>
        <ThemeProvider>
          <AuthProvider>
            <SkeletonProvider>
              <SmoothScroll>
                <AppShell />
              </SmoothScroll>
            </SkeletonProvider>
          </AuthProvider>
        </ThemeProvider>
      </CookieConsentProvider>
    </BrowserRouter>
  );
}

export default App;
