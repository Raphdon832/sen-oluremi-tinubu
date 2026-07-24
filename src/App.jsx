import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "./contexts/AuthContext";
import IntroVideo from "./pages/IntroVideo";
import Home from "./pages/Home";
import Feeds from "./pages/Feeds";
import Messages from "./pages/Messages";
import SectorDetail from "./pages/SectorDetail";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import BottomNav from "./components/BottomNav";

function IntroPage() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <IntroVideo onComplete={() => navigate("/", { replace: true })} />
    </div>
  );
}

function DashboardApp() {
  const navigate = useNavigate();

  return (
    <AuthProvider>
      <div className="app-container">
        <div className="flag-stripe" />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home onShowIntro={() => navigate("/intro")} />} />
            <Route path="/projects" element={<Feeds />} />
            <Route path="/achievements" element={<Messages />} />
            <Route path="/sector/:sectorId" element={<SectorDetail />} />
            <Route path="/impact" element={<Notifications />} />
            <Route path="/about" element={<Profile />} />
            <Route path="/feeds" element={<Navigate to="/projects" replace />} />
            <Route path="/messages" element={<Navigate to="/achievements" replace />} />
            <Route path="/notifications" element={<Navigate to="/impact" replace />} />
            <Route path="/profile" element={<Navigate to="/about" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
        <BottomNav />
      </div>
    </AuthProvider>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/intro" element={<IntroPage />} />
      <Route path="/*" element={<DashboardApp />} />
    </Routes>
  );
}

export default App;
