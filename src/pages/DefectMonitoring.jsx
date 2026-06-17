import React, { useState, useEffect } from 'react';
import SearchFilter from '../components/SearchFilter';
import DefectTable from '../components/DefectTable';
import Pagination from '../components/Pagination';
import defectsData from '../data/defects.json';

export default function DefectMonitoring() {
  const [defects, setDefects] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2; // Set to 2 to demonstrate pagination with our dummy data

  useEffect(() => {
    setDefects(defectsData);
  }, []);

  const filterOptions = [
    { label: 'Severity', values: ['All', 'Critical', 'High', 'Medium', 'Low'] },
    { label: 'Status', values: ['All', 'Open', 'In Progress', 'Resolved'] },
    { label: 'Category', values: ['All', 'Crack', 'Wear', 'Geometry', 'Vegetation'] }
  ];

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentDefects = defects.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Defect Monitoring</h1>
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
          Report Defect
        </button>
      </div>

      <div className="bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="p-5 border-b border-gray-200 dark:border-gray-700">
          <SearchFilter placeholder="Search defects by ID, location, or description..." options={filterOptions} />
        </div>
        <DefectTable defects={currentDefects} />
        <Pagination 
          currentPage={currentPage}
          totalItems={defects.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
