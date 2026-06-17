import { cn } from '../utils/cn';

export default function DashboardCard({ title, value, subtitle, icon: Icon, trend, trendValue, className }) {
  return (
    <div className={cn("bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-gray-700 p-5 shadow-sm", className)}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">{value}</p>
        </div>
        <div className="h-12 w-12 rounded-full bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
        </div>
      </div>
      
      {(trend || subtitle) && (
        <div className="mt-4 flex items-center text-sm">
          {trend === 'up' && <span className="text-red-500 font-medium">↑ {trendValue}</span>}
          {trend === 'down' && <span className="text-green-500 font-medium">↓ {trendValue}</span>}
          <span className="text-gray-500 dark:text-gray-400 ml-2">{subtitle}</span>
        </div>
      )}
    </div>
  );
}
