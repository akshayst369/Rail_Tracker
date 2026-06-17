import { cn } from '../utils/cn';

export default function ChartCard({ title, children, className }) {
  return (
    <div className={cn("bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col", className)}>
      <div className="p-5 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-white">{title}</h3>
      </div>
      <div className="p-5 flex-1 min-h-0">
        {children}
      </div>
    </div>
  );
}
