import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 mb-4 md:mb-0">
            <p className="flex items-center gap-2">
              © 2025 Mohammad Sayed. Made with 
              <Heart size={16} className="text-red-500 fill-current" />
              and lots of coffee.
            </p>
          </div>
          
          <div className="text-gray-400 text-sm">
            <p>Building the future, one line of code at a time.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;