import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, Printer } from 'lucide-react';
import ChartCard from '../components/ChartCard';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import Papa from 'papaparse';
import defectsData from '../data/defects.json';
import inspectionsData from '../data/inspections.json';

export default function Reports() {
  const [reportType, setReportType] = useState('Defect Analysis');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const generatePDF = (title, data, columns) => {
    const doc = new jsPDF();
    doc.text(title, 14, 15);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
    
    doc.autoTable({
      startY: 30,
      head: [columns.map(c => c.header)],
      body: data.map(row => columns.map(c => row[c.key])),
      theme: 'grid',
      styles: { fontSize: 8 },
      headStyles: { fillColor: [59, 130, 246] }
    });
    
    doc.save(`${title.replace(/\s+/g, '_').toLowerCase()}.pdf`);
  };

  const generateCSV = (title, data, columns) => {
    const csvData = data.map(row => {
      const obj = {};
      columns.forEach(c => {
        obj[c.header] = row[c.key];
      });
      return obj;
    });
    
    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.replace(/\s+/g, '_').toLowerCase()}.csv`;
    link.click();
  };

  const handleExport = (format, type) => {
    let data = [];
    let columns = [];
    let title = '';

    if (type === 'Monthly Summary Report') {
      title = 'Monthly Inspections Summary';
      data = inspectionsData.slice(0, 50); // Just taking top 50 for demo
      columns = [
        { header: 'ID', key: 'id' },
        { header: 'Date', key: 'date' },
        { header: 'Route', key: 'route' },
        { header: 'Inspector', key: 'inspector' },
        { header: 'Status', key: 'status' },
        { header: 'Findings', key: 'findings' }
      ];
    } else if (type === 'Critical Defects Report') {
      title = 'Critical Defects Report';
      data = defectsData.filter(d => d.severity === 'Critical' || d.severity === 'High');
      columns = [
        { header: 'ID', key: 'id' },
        { header: 'Date', key: 'date' },
        { header: 'Type', key: 'type' },
        { header: 'Severity', key: 'severity' },
        { header: 'Location', key: 'location' },
        { header: 'Status', key: 'status' }
      ];
    } else if (type === 'Inspector Performance') {
      title = 'Inspector Performance';
      // Aggregate data by inspector
      const perf = inspectionsData.reduce((acc, curr) => {
        if (!acc[curr.inspector]) {
          acc[curr.inspector] = { inspector: curr.inspector, total: 0, completed: 0, findings: 0 };
        }
        acc[curr.inspector].total++;
        if (curr.status === 'Completed') acc[curr.inspector].completed++;
        acc[curr.inspector].findings += curr.findings;
        return acc;
      }, {});
      data = Object.values(perf);
      columns = [
        { header: 'Inspector', key: 'inspector' },
        { header: 'Total Inspections', key: 'total' },
        { header: 'Completed', key: 'completed' },
        { header: 'Total Findings', key: 'findings' }
      ];
    }

    if (format === 'PDF') {
      generatePDF(title, data, columns);
    } else {
      generateCSV(title, data, columns);
    }
  };

  const handleCustomGenerate = () => {
    if (reportType === 'Defect Analysis') {
      handleExport('PDF', 'Critical Defects Report');
    } else {
      handleExport('PDF', 'Monthly Summary Report');
    }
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
              onClick={() => handleExport('PDF', 'Monthly Summary Report')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors text-sm"
            >
              <FileText className="h-4 w-4 text-red-500" />
              PDF
            </button>
            <button 
              onClick={() => handleExport('CSV', 'Monthly Summary Report')}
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
              onClick={() => handleExport('PDF', 'Critical Defects Report')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors text-sm"
            >
              <FileText className="h-4 w-4 text-red-500" />
              PDF
            </button>
            <button 
              onClick={() => handleExport('CSV', 'Critical Defects Report')}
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
              onClick={() => handleExport('PDF', 'Inspector Performance')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors text-sm"
            >
              <FileText className="h-4 w-4 text-red-500" />
              PDF
            </button>
            <button 
              onClick={() => handleExport('CSV', 'Inspector Performance')}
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
            <select 
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100"
            >
              <option>Defect Analysis</option>
              <option>Inspection Coverage</option>
              <option>Maintenance Log</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date Range (Start)</label>
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="block w-full pl-3 pr-3 py-2 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date Range (End)</label>
            <input 
              type="date" 
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="block w-full pl-3 pr-3 py-2 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100" 
            />
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button className="flex items-center gap-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 px-4 py-2 rounded-md font-medium transition-colors">
            <Printer className="h-5 w-5" />
            Print Preview
          </button>
          <button 
            onClick={handleCustomGenerate}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
          >
            <Download className="h-5 w-5" />
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
}
