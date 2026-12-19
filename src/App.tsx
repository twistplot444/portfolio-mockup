import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { PAGES } from "./seo";
import Home from "./pages/Home";
import Work from "./pages/Work";
import WorkAllMarket from "./pages/WorkAllMarket";
import WorkWavehead from "./pages/WorkWavehead";
import WorkMeridian from "./pages/WorkMeridian";
import WorkPlanetChow from "./pages/WorkPlanetChow";
import WorkMideLagos from "./pages/WorkMideLagos";
import WorkRevel from "./pages/WorkRevel";
import Work8Figurez from "./pages/Work8Figurez";
import About from "./pages/About";
import Store from "./pages/Store";

export function AppRoutes() {
  const { pathname } = useLocation();

  // Keeps the tab title right when moving between pages without a reload.
  useEffect(() => {
    const page = PAGES.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/"));
    if (page) document.title = page.title;
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work" element={<Work />} />
      <Route path="/work/all-market" element={<WorkAllMarket />} />
      <Route path="/work/wavehead" element={<WorkWavehead />} />
      <Route path="/work/meridian" element={<WorkMeridian />} />
      <Route path="/work/planet-chow" element={<WorkPlanetChow />} />
      <Route path="/work/mide-lagos" element={<WorkMideLagos />} />
      <Route path="/work/revel-exchange" element={<WorkRevel />} />
      <Route path="/work/8figurez" element={<Work8Figurez />} />
      <Route path="/about" element={<About />} />
      <Route path="/store" element={<Store />} />
    </Routes>
  );
}
