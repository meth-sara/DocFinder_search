
import React from 'react';
import { ShieldCheck, Info, HelpCircle, PhoneCall } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center space-x-2 text-white mb-4">
            <ShieldCheck className="w-6 h-6 text-blue-500" />
            <span className="text-lg font-bold">DocFinder</span>
          </div>
          <p className="text-sm">
            The official government-authorized portal for lost and found official documents. Secured by state-of-the-art encryption.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-400">Report Lost</a></li>
            <li><a href="#" className="hover:text-blue-400">Verification Process</a></li>
            <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-400">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center space-x-2"><HelpCircle className="w-4 h-4"/> <span>FAQs</span></li>
            <li className="flex items-center space-x-2"><Info className="w-4 h-4"/> <span>How it Works</span></li>
            <li className="flex items-center space-x-2"><PhoneCall className="w-4 h-4"/> <span>24/7 Helpline</span></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Gov Portals</h4>
          <div className="flex flex-wrap gap-2">
            <span className="bg-gray-800 px-2 py-1 rounded text-xs">Department of Immigration</span>
            <span className="bg-gray-800 px-2 py-1 rounded text-xs">Police HQ</span>
            <span className="bg-gray-800 px-2 py-1 rounded text-xs">RMV Services</span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-xs">
        <p>© {new Date().getFullYear()} DocFinder. A Project of National Digital Identity Initiative. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
