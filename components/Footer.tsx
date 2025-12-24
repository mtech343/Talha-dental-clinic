
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Phone, MapPin, Mail } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../constants';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col gap-4">
          <div className="bg-white p-2 rounded-lg inline-block w-fit">
             <Logo />
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Committed to providing high-quality dental care with a personal touch in Jhelum. Your smile is our priority.
          </p>
          <div className="flex gap-4 mt-4">
            <a href={CLINIC_INFO.instagram} target="_blank" rel="noopener noreferrer" className="bg-slate-800 p-2 rounded-full hover:bg-cyan-600 hover:text-white transition-all">
              <Instagram size={20} />
            </a>
            <a href={CLINIC_INFO.facebook} target="_blank" rel="noopener noreferrer" className="bg-slate-800 p-2 rounded-full hover:bg-cyan-600 hover:text-white transition-all">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-4 text-sm">
            {NAV_LINKS.map(link => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-cyan-500 transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Our Services</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li><Link to="/services" className="hover:text-cyan-500 transition-colors">Root Canal</Link></li>
            <li><Link to="/services" className="hover:text-cyan-500 transition-colors">Teeth Whitening</Link></li>
            <li><Link to="/services" className="hover:text-cyan-500 transition-colors">Dental Implants</Link></li>
            <li><Link to="/services" className="hover:text-cyan-500 transition-colors">Orthodontics</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-cyan-500 mt-1 shrink-0" />
              <span>{CLINIC_INFO.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-cyan-500 shrink-0" />
              <span>{CLINIC_INFO.phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-cyan-500 shrink-0" />
              <span>{CLINIC_INFO.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} {CLINIC_INFO.name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
