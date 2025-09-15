import React from 'react';
import { useAppContext } from '../context/AppContext';
import { InsightCard } from '../components/InsightCard';
import { DollarSign, Database, Shield, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const { state } = useAppContext();

  const insights = [
    {
      title: 'Your Earnings This Month',
      category: 'earnings',
      description: 'You\'ve earned $24.50 from 3 data sharing transactions this month. Your location data is in high demand!',
      trend: 'up',
      metrics: [
        { label: 'This Month', value: '$24.50' },
        { label: 'Last Month', value: '$18.20' },
        { label: 'Growth', value: '+34.6%' },
      ],
      actionable: true,
    },
    {
      title: 'Privacy Score',
      category: 'privacy',
      description: 'Your data is shared with maximum anonymization. 100% of your transactions maintain your privacy.',
      trend: 'stable',
      metrics: [
        { label: 'Anonymization Level', value: 'Maximum' },
        { label: 'Data Retention', value: '30 days' },
        { label: 'Shared Safely', value: '100%' },
      ],
    },
    {
      title: 'Market Opportunity',
      category: 'market',
      description: 'There are 5 new data requests matching your profile. Fitness data requests increased by 40% this week.',
      trend: 'up',
      metrics: [
        { label: 'Available Requests', value: '5' },
        { label: 'Potential Earnings', value: '$45.00' },
        { label: 'Match Score', value: '85%' },
      ],
      actionable: true,
    },
  ];

  const stats = [
    {
      name: 'Total Earnings',
      value: `$${state.user.totalEarnings.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      name: 'Active Data Points',
      value: state.dataPoints.length,
      icon: Database,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      name: 'Privacy Level',
      value: 'Maximum',
      icon: Shield,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      name: 'Monthly Growth',
      value: '+34.6%',
      icon: TrendingUp,
      color: 'text-accent',
      bgColor: 'bg-accent bg-opacity-10',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Welcome back, {state.user.firstName || 'User'}!
        </h1>
        <p className="text-text-secondary">
          Here's what's happening with your data monetization.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Insights */}
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-6">Your Insights</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {insights.map((insight, index) => (
            <InsightCard key={index} insight={insight} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <h4 className="font-medium text-text-primary">Browse Marketplace</h4>
            <p className="text-sm text-text-secondary mt-1">Find new data requests</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <h4 className="font-medium text-text-primary">Update Privacy Settings</h4>
            <p className="text-sm text-text-secondary mt-1">Adjust your preferences</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <h4 className="font-medium text-text-primary">View Earnings</h4>
            <p className="text-sm text-text-secondary mt-1">Check your transactions</p>
          </button>
        </div>
      </div>
    </div>
  );
}