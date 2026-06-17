import { Search, Filter } from 'lucide-react';

export default function SearchFilter({ 
  placeholder, 
  options, 
  searchValue, 
  onSearchChange, 
  filterValues, 
  onFilterChange 
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          placeholder={placeholder || "Search..."}
        />
      </div>
      
      <div className="flex gap-2 flex-wrap sm:flex-nowrap">
        {options?.map((opt) => (
          <select 
            key={opt.label}
            value={filterValues[opt.label] || 'All'}
            onChange={(e) => onFilterChange(opt.label, e.target.value)}
            className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100"
          >
            <option disabled>{opt.label}</option>
            {opt.values.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        ))}
        <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-dark-800 hover:bg-gray-50 dark:hover:bg-dark-700">
          <Filter className="h-4 w-4 mr-2 text-gray-500" />
          More Filters
        </button>
      </div>
    </div>
  );
}
