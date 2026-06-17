import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Search, Train, AlertTriangle, ShieldAlert, Wrench } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import ChartCard from '../components/ChartCard';
import DefectTable from '../components/DefectTable';
import InspectionTable from '../components/InspectionTable';
import inspectionsData from '../data/inspections.json';
import defectsData from '../data/defects.json';

const trendData = [
  { name: 'Jan', defects: 40 },
  { name: 'Feb', defects: 30 },
  { name: 'Mar', defects: 20 },
  { name: 'Apr', defects: 27 },
  { name: 'May', defects: 18 },
  { name: 'Jun', defects: 23 },
  { name: 'Jul', defects: 34 },
];

const categoryData = [
  { name: 'Crack', value: 400 },
  { name: 'Wear', value: 300 },
  { name: 'Geometry', value: 300 },
  { name: 'Fastener', value: 200 },
];

const COLORS = ['#ef4444', '#f97316', '#eab308', '#3b82f6'];

export default function Dashboard() {
  const [recentDefects, setRecentDefects] = useState([]);
  const [recentInspections, setRecentInspections] = useState([]);

  useEffect(() => {
    setRecentDefects(defectsData.slice(0, 5));
    setRecentInspections(inspectionsData.slice(0, 5));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">Last updated: Today at 09:41 AM</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Total Tracks Inspected" 
          value="1,245 km" 
          icon={Train} 
          trend="up" 
          trendValue="12%" 
          subtitle="vs last month"
        />
        <DashboardCard 
          title="Total Defects" 
          value="156" 
          icon={AlertTriangle} 
          trend="down" 
          trendValue="4%" 
          subtitle="vs last month"
        />
        <DashboardCard 
          title="Critical Defects" 
          value="12" 
          icon={ShieldAlert} 
          className="border-red-200 dark:border-red-900/50"
        />
        <DashboardCard 
          title="Maintenance Pending" 
          value="43" 
          icon={Wrench} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard title="Monthly Defect Trend" className="lg:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorDefects" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Area type="monotone" dataKey="defects" stroke="#3b82f6" fillOpacity={1} fill="url(#colorDefects)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Defect Distribution">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-4">
            {categoryData.map((entry, index) => (
              <div key={entry.name} className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index] }}></span>
                {entry.name}
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Recent Defects">
          <DefectTable defects={recentDefects} />
        </ChartCard>
        <ChartCard title="Recent Inspections">
          <InspectionTable inspections={recentInspections} />
        </ChartCard>
      </div>
    </div>
  );
}
