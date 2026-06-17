import React, { useState, useEffect, useMemo } from 'react';
import SearchFilter from '../components/SearchFilter';
import DefectTable from '../components/DefectTable';
import Pagination from '../components/Pagination';
import DefectDetailsModal from '../components/DefectDetailsModal';
import defectsData from '../data/defects.json';

export default function DefectMonitoring() {
  const [defects, setDefects] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const [searchValue, setSearchValue] = useState('');
  const [filterValues, setFilterValues] = useState({
    Severity: 'All',
    Status: 'All',
    Category: 'All'
  });
  
  const [selectedDefect, setSelectedDefect] = useState(null);

  useEffect(() => {
    setDefects(defectsData);
  }, []);

  const filterOptions = [
    { label: 'Severity', values: ['All', 'Critical', 'High', 'Medium', 'Low'] },
    { label: 'Status', values: ['All', 'Open', 'In Progress', 'Resolved'] },
    { label: 'Category', values: ['All', 'Crack', 'Wear', 'Geometry', 'Vegetation', 'Fastener', 'Signal Failure'] }
  ];

  const handleFilterChange = (key, value) => {
    setFilterValues(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to first page on filter change
  };

  const handleSearchChange = (value) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const filteredDefects = useMemo(() => {
    return defects.filter(defect => {
      // Search matching
      const matchesSearch = 
        defect.id.toLowerCase().includes(searchValue.toLowerCase()) ||
        defect.location.toLowerCase().includes(searchValue.toLowerCase()) ||
        defect.description.toLowerCase().includes(searchValue.toLowerCase());
      
      if (!matchesSearch) return false;

      // Filter matching
      if (filterValues.Severity !== 'All' && defect.severity !== filterValues.Severity) return false;
      if (filterValues.Status !== 'All' && defect.status !== filterValues.Status) return false;
      if (filterValues.Category !== 'All' && defect.type !== filterValues.Category) return false;

      return true;
    });
  }, [defects, searchValue, filterValues]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentDefects = filteredDefects.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Defect Monitoring</h1>
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
          Report Defect
        </button>
      </div>

      <div className="bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-200 dark:border-gray-700">
          <SearchFilter 
            placeholder="Search defects by ID, location, or description..." 
            options={filterOptions} 
            searchValue={searchValue}
            onSearchChange={handleSearchChange}
            filterValues={filterValues}
            onFilterChange={handleFilterChange}
          />
        </div>
        <DefectTable 
          defects={currentDefects} 
          onView={(defect) => setSelectedDefect(defect)}
        />
        {filteredDefects.length > 0 && (
          <Pagination 
            currentPage={currentPage}
            totalItems={filteredDefects.length}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        )}
      </div>

      {selectedDefect && (
        <DefectDetailsModal 
          defect={selectedDefect} 
          onClose={() => setSelectedDefect(null)} 
        />
      )}
    </div>
  );
}
