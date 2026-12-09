import { Suspense, lazy } from "react";
import { Routes, Route, Navigate, useParams } from "react-router";
import { AppProvider } from "@/context/AppContext";
import BottomNav from "@/components/BottomNav";
import NavHint from "@/components/NavHint";
import PageTransition from "@/components/PageTransition";
import PageLoader from "@/components/PageLoader";
import UnlockToast from "@/components/UnlockToast";
import HomePage from "@/pages/Home";

/**
 * Home ships in the entry chunk so the first screen paints without a second
 * request. Every other route is split out, which keeps the initial download
 * off the packing lists, quiz, guides and city data — all six translations of
 * each — that most sessions never open.
 */
const CountryDetailPage = lazy(() => import("@/pages/CountryDetail"));
const WorldMapPage = lazy(() => import("@/pages/WorldMap"));
const JournalPage = lazy(() => import("@/pages/Journal"));
const CityDetailPage = lazy(() => import("@/pages/CityDetail"));
const TimeTravelPage = lazy(() => import("@/pages/TimeTravel"));
const FavoritesPage = lazy(() => import("@/pages/Favorites"));
const ToolsPage = lazy(() => import("@/pages/Tools"));
const PackingPage = lazy(() => import("@/pages/Packing"));
const StylePrescriptionPage = lazy(() => import("@/pages/StylePrescription"));
const PremiumPage = lazy(() => import("@/pages/Premium"));
const GuideDetailPage = lazy(() => import("@/pages/GuideDetail"));
const ProfilePage = lazy(() => import("@/pages/Profile"));
const Login = lazy(() => import("@/pages/Login"));
const ResetPasswordPage = lazy(() => import("@/pages/ResetPassword"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicy"));
const SupportPage = lazy(() => import("@/pages/Support"));
const NotFound = lazy(() => import("@/pages/NotFound"));


/** `/country/:slug/travel` → `/country/:slug?b=when` */
function TravelRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/country/${slug}?b=when`} replace />;
}

export default function App() {
  return (
    <AppProvider>
      {/* bg-background resolves to the Atlas paper token, so light and dark
          are driven from one place instead of a hardcoded hex. */}
      {/* Horizontal insets live here rather than on each page: in landscape
          on a notched phone one side is inset, and every screen needs it. */}
      <div
        className="app-shell min-h-screen bg-background"
        style={{
          paddingLeft: "var(--safe-left)",
          paddingRight: "var(--safe-right)",
        }}
      >
        <PageTransition>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/country/:slug" element={<CountryDetailPage />} />
              {/* Gezi rehberi artık ülke sayfasının bir bölümü. Eski adres
                  yayınlanmış sürümde ve arama sonuçlarında duruyor, o yüzden
                  silinmiyor: aynı içeriğin yeni yerine yönleniyor. */}
              <Route
                path="/country/:slug/travel"
                element={<TravelRedirect />}
              />
              <Route path="/city/:slug" element={<CityDetailPage />} />
              <Route path="/time-travel" element={<TimeTravelPage />} />
              <Route path="/time-travel/:eraId" element={<TimeTravelPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/map" element={<WorldMapPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/packing" element={<PackingPage />} />
              <Route path="/packing/:slug" element={<PackingPage />} />
              <Route path="/style" element={<StylePrescriptionPage />} />
              {/* Stilini Bul ve Ne Giymeliyim tek özellikte birleşti.
                  Eski adres yayındaki sürümde ve paylaşılmış bağlantılarda
                  duruyor, o yüzden siliniyor değil yönleniyor. */}
              <Route path="/quiz" element={<Navigate to="/style" replace />} />
              <Route path="/premium" element={<PremiumPage />} />
              <Route path="/guides/:slug" element={<GuideDetailPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              {/* Apple'ın zorunlu tuttuğu Support URL buraya bakıyor;
                  hesapsız ve abonesiz açılması şart. */}
              <Route path="/support" element={<SupportPage />} />
              <Route path="/login" element={<Login />} />
              {/* E-postadaki bağlantının düştüğü yer; token'sız açılırsa
                  bağlantı isteme ekranı oluyor. */}
              <Route path="/reset" element={<ResetPasswordPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageTransition>
        <BottomNav />
        <NavHint />
        <UnlockToast />
      </div>
    </AppProvider>
  );
}
