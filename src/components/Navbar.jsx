import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

export default function Navbar() {
  return (
    <header className="h-16 bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center flex-1">
        <button className="md:hidden p-2 -ml-2 mr-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
          <Icons.Menu className="h-6 w-6" />
        </button>
        
        <div className="max-w-md w-full relative hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icons.Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-gray-50 dark:bg-dark-700 dark:border-gray-600 dark:text-gray-200 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-150 ease-in-out"
            placeholder="Search inspections, defects..."
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-1 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 relative">
          <Icons.Bell className="h-6 w-6" />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-dark-800" />
        </button>
        
        <div className="h-8 w-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center border border-primary-200 dark:border-primary-800">
          <Icons.User className="h-5 w-5 text-primary-600 dark:text-primary-400" />
        </div>
      </div>
    </header>
  );
}
