import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#ddd]">
      <div className="mx-auto px-6 md:px-12 lg:px-20 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/images/academylogo.png"
              alt="Academy Logo"
              className="h-15 w-auto"
            />
          </div>
          <p className="text-sm leading-relaxed">
            Building the next generation of cybersecurity professionals through
            real-world training, research, and innovation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-[#007d77] font-semibold text-xl mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/about/vision-mission" className="hover:text-green-400">About Us</Link></li>
            <li><Link to="/programs" className="hover:text-green-400">Programs</Link></li>
            <li><Link to="/admissions" className="hover:text-green-400">Admissions</Link></li>
            <li><Link to="/research" className="hover:text-green-400">Research</Link></li>
            <li><Link to="/resources" className="hover:text-green-400">Resources</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-[#007d77] font-semibold text-xl mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-green-400" /> info@ironandbyte.online
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-green-400" /> +91 8249130282
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-green-400" /> 3rd Floor, D-124, Koelnagar, Rourkela, Odisha - 769014
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-[#007d77] font-semibold text-xl mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-green-400">
              <Facebook size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-green-400">
              <Twitter size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-green-400">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#007d77] py-4 text-center text-sm text-black-400">
        © {new Date().getFullYear()} Iron and Byte Academy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
