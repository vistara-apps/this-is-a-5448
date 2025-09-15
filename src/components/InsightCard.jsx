import React from 'react';
import { TrendingUp, TrendingDown, Minus, Eye } from 'lucide-react';

export function InsightCard({ insight }) {
  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-5 w-5 text-red-500" />;
      default:
        return <Minus className="h-5 w-5 text-gray-400" />;
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'earnings': 'bg-green-100 text-green-800',
      'privacy': 'bg-blue-100 text-blue-800',
      'market': 'bg-purple-100 text-purple-800',
      'data': 'bg-orange-100 text-orange-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="card hover:shadow-lg transition-shadow animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent bg-opacity-10 rounded-lg">
            <Eye className="h-6 w-6 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{insight.title}</h3>
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(insight.category)}`}>
              {insight.category}
            </span>
          </div>
        </div>
        {insight.trend && getTrendIcon(insight.trend)}
      </div>

      <p className="text-text-secondary mb-4 leading-relaxed">
        {insight.description}
      </p>

      {insight.metrics && (
        <div className="space-y-3">
          {insight.metrics.map((metric, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">{metric.label}</span>
              <span className="text-sm font-semibold text-text-primary">{metric.value}</span>
            </div>
          ))}
        </div>
      )}

      {insight.actionable && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button className="text-primary hover:text-opacity-80 text-sm font-medium">
            View Details →
          </button>
        </div>
      )}
    </div>
  );
}