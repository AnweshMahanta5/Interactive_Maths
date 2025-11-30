
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Sequences from "./pages/Sequences";
import ThreeDPlayground from "./pages/ThreeDPlayground";
import LearnMath from "./pages/LearnMath";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sequences" element={<Sequences />} />
          <Route path="/3d" element={<ThreeDPlayground />} />
          <Route path="/learn" element={<LearnMath />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 text-xs text-center py-3 text-slate-500">
        Recreational Mathematical Modelling • Built with React
      </footer>
    </div>
  );
}
