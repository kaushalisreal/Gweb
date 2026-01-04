import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="w-full px-6 md:px-12 lg:px-20 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <div className="flex items-end gap-0.5">
            <img src="/g-logo.png" alt="G" className="h-6 md:h-8" />
            <span className="text-[10px] md:text-xs font-bold tracking-tight text-ios-text pb-0.5">WEB</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">© 2026 Generattiv Technologies Pvt. Ltd. All rights reserved.</p>
        </div>

        <div className="flex space-x-6">
          <a href="#" className="text-sm text-gray-500 hover:text-ios-text transition-colors">Privacy</a>
          <a href="#" className="text-sm text-gray-500 hover:text-ios-text transition-colors">Terms</a>
          <a href="#" className="text-sm text-gray-500 hover:text-ios-text transition-colors">Twitter</a>
          <a href="#" className="text-sm text-gray-500 hover:text-ios-text transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
};