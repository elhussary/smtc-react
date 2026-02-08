
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex flex-col items-start leading-tight mb-6">
              <span className="text-2xl font-bold tracking-tighter text-white">SMTC</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-red-500">Swiss Master Technology Center</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              With 25 years of Swiss manufacturing experience, SMTC provides high-precision, tight-tolerance contract manufacturing for global industries.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Industries</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/industries" className="hover:text-red-500 transition-colors">Oil & Gas</Link></li>
              <li><Link to="/industries" className="hover:text-red-500 transition-colors">Automotive</Link></li>
              <li><Link to="/industries" className="hover:text-red-500 transition-colors">Medical & Dental</Link></li>
              <li><Link to="/industries" className="hover:text-red-500 transition-colors">Aerospace</Link></li>
              <li><Link to="/industries" className="hover:text-red-500 transition-colors">Precision Electronics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-red-500 transition-colors">About Us</Link></li>
              <li><Link to="/capabilities" className="hover:text-red-500 transition-colors">Capabilities</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition-colors">Contact Us</Link></li>
              <li><Link to="/quote" className="hover:text-red-500 transition-colors">Request Quote</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>International Manufacturing Park</li>
              <li>Global Logistics Hub</li>
              <li>Region Center</li>
              <li className="pt-2 text-white">info@smtc-precision.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:row justify-between items-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Swiss Master Technology Center. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
