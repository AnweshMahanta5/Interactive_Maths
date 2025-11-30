
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    "px-3 py-1 rounded-full text-sm font-medium transition-colors " +
    (isActive
      ? "bg-indigo-600 text-white"
      : "text-slate-700 hover:bg-slate-200");

  return (
    <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🧮</span>
          <span className="font-semibold text-lg">Recreational Maths Lab</span>
        </Link>
        <div className="flex gap-2">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/sequences" className={linkClass}>
            Sequences
          </NavLink>
          <NavLink to="/3d" className={linkClass}>
            3D Figures
          </NavLink>
          <NavLink to="/learn" className={linkClass}>
            Learn &amp; Play
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
