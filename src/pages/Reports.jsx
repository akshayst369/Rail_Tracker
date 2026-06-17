import React from 'react';
import { Download, FileText, FileSpreadsheet, Printer } from 'lucide-react';
import ChartCard from '../components/ChartCard';

export default function Reports() {
  const handleExport = (type) => {
    alert(`Exporting as ${type}...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reports Generator</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ChartCard title="Monthly Summary Report" className="flex flex-col">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            Comprehensive overview of all inspections, defects found, and maintenance activities for the current month.
          </p>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <button 
              onClick={() => handleExport('PDF')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors text-sm"
            >
              <FileText className="h-4 w-4 text-red-500" />
              PDF
            </button>
            <button 
              onClick={() => handleExport('CSV')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors text-sm"
            >
              <FileSpreadsheet className="h-4 w-4 text-green-500" />
              CSV
            </button>
          </div>
        </ChartCard>

        <ChartCard title="Critical Defects Report" className="flex flex-col">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            Detailed list of all unresolved critical and high-severity defects requiring immediate attention.
          </p>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <button 
              onClick={() => handleExport('PDF')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors text-sm"
            >
              <FileText className="h-4 w-4 text-red-500" />
              PDF
            </button>
            <button 
              onClick={() => handleExport('CSV')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors text-sm"
            >
              <FileSpreadsheet className="h-4 w-4 text-green-500" />
              CSV
            </button>
          </div>
        </ChartCard>

        <ChartCard title="Inspector Performance" className="flex flex-col">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            Statistics on inspections completed, distance covered, and accuracy rates per inspector.
          </p>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <button 
              onClick={() => handleExport('PDF')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors text-sm"
            >
              <FileText className="h-4 w-4 text-red-500" />
              PDF
            </button>
            <button 
              onClick={() => handleExport('CSV')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors text-sm"
            >
              <FileSpreadsheet className="h-4 w-4 text-green-500" />
              CSV
            </button>
          </div>
        </ChartCard>
      </div>

      <div className="bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm p-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Custom Report Generation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Report Type</label>
            <select className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100">
              <option>Defect Analysis</option>
              <option>Inspection Coverage</option>
              <option>Maintenance Log</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date Range (Start)</label>
            <input type="date" className="block w-full pl-3 pr-3 py-2 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date Range (End)</label>
            <input type="date" className="block w-full pl-3 pr-3 py-2 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100" />
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button className="flex items-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors">
            <Printer className="h-5 w-5" />
            Print Preview
          </button>
          <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
            <Download className="h-5 w-5" />
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
}
