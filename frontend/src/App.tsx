import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/gym_owner/dashboard";
import DashboardMember from "./pages/member/Dashboard";
import Profile from "./pages/member/Profile";
import Notification from "./pages/member/Notification";
import NutrientionTip from "./pages/member/NutrientionTip";
import Membership from "./pages/member/Membership";
import Payment from "./pages/member/Payment";
import ForgetPassword from "./pages/Forget_password";
import Reset_password from "./pages/Reset_password";
import SignUpPage from "./pages/SignUpPage";
import Gym_center from "./pages/Gym_center";
import ClassBooking from "./pages/member/ClassBooking";
import ErrorHandle from "./pages/member/Component/ErrorHandler";
import SendMessage from "./pages/member/Component/SendMessage";

function AppRoutes() {
  const location = useLocation();
  const [isNavigating, setIsNavigating] = useState(false);
  const [offlineInteraction, setOfflineInteraction] = useState(false);
  const navigationTimer = useRef<number | null>(null);
  const previousLocationKey = useRef(location.key);

  const startNavigationProgress = useCallback(() => {
    setIsNavigating(true);
    if (navigationTimer.current !== null) {
      window.clearTimeout(navigationTimer.current);
    }
    navigationTimer.current = window.setTimeout(() => {
      setIsNavigating(false);
      navigationTimer.current = null;
    }, 700);
  }, []);

  useEffect(() => {
    if (previousLocationKey.current === location.key) return;
    previousLocationKey.current = location.key;
    startNavigationProgress();
  }, [location.key, startNavigationProgress]);

  useEffect(() => {
    const handleOnline = () => setOfflineInteraction(false);
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, []);

  useEffect(
    () => () => {
      if (navigationTimer.current !== null) {
        window.clearTimeout(navigationTimer.current);
      }
    },
    [],
  );

  const handleNavigationClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const interactive = target.closest("a[href], button");
    if (!interactive) return;

    if (!navigator.onLine) {
      event.preventDefault();
      event.stopPropagation();
      if (navigationTimer.current !== null) {
        window.clearTimeout(navigationTimer.current);
        navigationTimer.current = null;
      }
      setIsNavigating(false);
      setOfflineInteraction(true);
      return;
    }

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(interactive instanceof HTMLAnchorElement)
    ) {
      return;
    }

    const link = interactive;
    if ((link.target && link.target !== "_self") || link.hasAttribute("download")) return;

    const destination = new URL(link.href, window.location.href);
    const currentPath = `${location.pathname}${location.search}${location.hash}`;
    const destinationPath = `${destination.pathname}${destination.search}${destination.hash}`;
    if (destination.origin !== window.location.origin || destinationPath === currentPath) return;

    startNavigationProgress();
  };

  return (
    <div className="min-h-screen" onClickCapture={handleNavigationClick}>
      {isNavigating && (
        <div
          role="progressbar"
          aria-label="Loading page"
          aria-valuetext="Loading"
          className="fixed inset-x-0 top-0 z-[100] h-1 overflow-hidden"
        >
          <div className="animate-navigation-progress h-0.5 w-1/3 bg-blue-600" />
        </div>
      )}
      <Toaster position="top-right" richColors />
      {offlineInteraction ? (
        <ErrorHandle
          statusCode={503}
          title="You are offline"
          message="Check your internet connection, then try again."
        />
      ) : (
        <>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/v1/auth/login" element={<LoginPage />} />
            <Route path="/owner/dashboard" element={<Dashboard />} />
            <Route path="/v1/member/dashboard" element={<DashboardMember />} />
            <Route path="/v1/auth/forget-password" element={<ForgetPassword />} />
            <Route path="/v1/auth/reset-password" element={<Reset_password />} />
            <Route path="/v1/auth/register" element={<SignUpPage />} />
            <Route path="/v1/gym-center" element={<Gym_center />} />
            <Route path="/v1/member/profile" element={<Profile />} />
            <Route path="/v1/member/nutrient-tips" element={<NutrientionTip />} />
            <Route path="/v1/member/notifications" element={<Notification />} />
            <Route path="/v1/member/payment" element={<Payment />} />
              <Route path="/v1/member/book-class" element={<ClassBooking />} />
               <Route path="/v1/member/membership" element={<Membership />} />
              
          </Routes>
          {location.pathname.startsWith("/v1/member/") && <SendMessage />}
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
