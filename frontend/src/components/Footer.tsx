import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-blue-100 py-12 border-t border-blue-900 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.3)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <Link to="/" className="text-3xl text-white font-extrabold tracking-tight mb-4 inline-block drop-shadow-sm">
              VisionInn
            </Link>
            <p className="text-blue-200 max-w-sm mt-2">
              Your gateway to extraordinary stays. We find the best hotels so you can focus on making memories.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-white transition-colors duration-200">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors duration-200">Contact</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors duration-200">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Legal</h3>
            <ul className="space-y-2">
              <li><span className="cursor-pointer hover:text-white transition-colors duration-200">Privacy Policy</span></li>
              <li><span className="cursor-pointer hover:text-white transition-colors duration-200">Terms of Service</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-blue-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2025 VisionInn. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200"><Facebook size={20} /></a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200"><Twitter size={20} /></a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200"><Instagram size={20} /></a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
