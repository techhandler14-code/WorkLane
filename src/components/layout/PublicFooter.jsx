import { Link } from "react-router-dom";

const PublicFooter = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand */}
          <div>
            <Link to="/" className="text-lg font-semibold tracking-tight text-white">
              Work<span className="text-blue-500">Lane</span>
            </Link>
            <p className="text-sm text-neutral-400 mt-2">
              Deliver work. Get paid faster.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-neutral-400 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-neutral-400 hover:text-white transition">
                  How it works
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-neutral-400 hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-neutral-400 hover:text-white transition">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-800 pt-8">
          <p className="text-sm text-neutral-500 text-center">
            © 2026 WorkLane. Built for freelancers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;