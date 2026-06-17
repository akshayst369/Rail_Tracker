import React, { useState, useEffect, useMemo } from 'react';
import SearchFilter from '../components/SearchFilter';
import InspectionTable from '../components/InspectionTable';
import Pagination from '../components/Pagination';
import inspectionsData from '../data/inspections.json';
import { Calendar } from 'lucide-react';

export default function InspectionHistory() {
  const [inspections, setInspections] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const [searchValue, setSearchValue] = useState('');
  const [filterValues, setFilterValues] = useState({
    Status: 'All',
    Inspector: 'All'
  });

  useEffect(() => {
    setInspections(inspectionsData);
  }, []);

  // Extract unique inspectors dynamically
  const inspectorOptions = useMemo(() => {
    const unique = ['All', ...new Set(inspectionsData.map(i => i.inspector))];
    return unique;
  }, []);

  const filterOptions = [
    { label: 'Status', values: ['All', 'Completed', 'In Progress', 'Scheduled'] },
    { label: 'Inspector', values: inspectorOptions }
  ];

  const handleFilterChange = (key, value) => {
    setFilterValues(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const filteredInspections = useMemo(() => {
    return inspections.filter(insp => {
      const matchesSearch = 
        insp.id.toLowerCase().includes(searchValue.toLowerCase()) ||
        insp.route.toLowerCase().includes(searchValue.toLowerCase()) ||
        insp.inspector.toLowerCase().includes(searchValue.toLowerCase());
      
      if (!matchesSearch) return false;

      if (filterValues.Status !== 'All' && insp.status !== filterValues.Status) return false;
      if (filterValues.Inspector !== 'All' && insp.inspector !== filterValues.Inspector) return false;

      return true;
    });
  }, [inspections, searchValue, filterValues]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentInspections = filteredInspections.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inspection History</h1>
        <button className="flex items-center bg-white dark:bg-dark-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-700 px-4 py-2 rounded-md font-medium transition-colors">
          <Calendar className="h-5 w-5 mr-2 text-gray-500" />
          Schedule Inspection
        </button>
      </div>

      <div className="bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-200 dark:border-gray-700">
          <SearchFilter 
            placeholder="Search inspections by ID, route, or inspector..." 
            options={filterOptions} 
            searchValue={searchValue}
            onSearchChange={handleSearchChange}
            filterValues={filterValues}
            onFilterChange={handleFilterChange}
          />
        </div>
        <InspectionTable inspections={currentInspections} />
        {filteredInspections.length > 0 && (
          <Pagination 
            currentPage={currentPage}
            totalItems={filteredInspections.length}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
}
