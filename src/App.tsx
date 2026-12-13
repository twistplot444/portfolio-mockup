import { BrowserRouter, Routes, Route } from "react-router-dom";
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

function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}

export default App;
