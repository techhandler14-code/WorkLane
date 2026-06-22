import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const PublicNavbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-[#0A0A0A] border-b border-neutral-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 64 64">
            <defs>
              <marker id="an" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            </defs>
            <rect width="64" height="64" rx="10" fill="#1A1A2E" />
            <polyline points="10,44 18,56 26,34 34,56 42,34" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="40,34 40,56 52,56" fill="none" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="36" y1="48" x2="50" y2="14" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" markerEnd="url(#an)" />
          </svg>
          Work<span className="text-blue-500">Lane</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm text-neutral-400 hover:text-white transition">Home</Link>
          <Link to="/about" className="text-sm text-neutral-400 hover:text-white transition">About</Link>
          <Link to="/contact" className="text-sm text-neutral-400 hover:text-white transition">Contact</Link>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => navigate("/login")} className="px-4 py-2 text-sm font-medium text-neutral-400 hover:text-white transition">
            Sign in
          </button>
          <button onClick={() => navigate("/register")} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition">
            Get started
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden text-neutral-400 hover:text-white transition"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-neutral-800 px-6 py-4 space-y-3">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block text-sm text-neutral-400 hover:text-white transition">Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className="block text-sm text-neutral-400 hover:text-white transition">About</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="block text-sm text-neutral-400 hover:text-white transition">Contact</Link>

          <div className="pt-3 border-t border-neutral-800 flex flex-col gap-2">
            <button
              onClick={() => { setMenuOpen(false); navigate("/login"); }}
              className="w-full text-left px-3 py-2 text-sm font-medium text-neutral-400 hover:text-white transition"
            >
              Sign in
            </button>
            <button
              onClick={() => { setMenuOpen(false); navigate("/register"); }}
              className="w-full px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition text-center"
            >
              Get started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default PublicNavbar;