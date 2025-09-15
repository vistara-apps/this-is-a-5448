import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { DollarSign, TrendingUp, Calendar, Download } from 'lucide-react';

export function Earnings() {
  const { state } = useAppContext();
  const [timeFrame, setTimeFrame] = useState('month');

  // Sample transaction data
  const sampleTransactions = [
    {
      transactionId: 'txn_001',
      requestId: 'req_001',
      amount: 15.00,
      status: 'completed',
      transactionDate: '2024-01-15T10:30:00Z',
      requesterName: 'Urban Planning Institute',
      dataType: 'location',
    },
    {
      transactionId: 'txn_002',
      requestId: 'req_002',
      amount: 25.50,
      status: 'completed',
      transactionDate: '2024-01-10T14:20:00Z',
      requesterName: 'Health Research Labs',
      dataType: 'fitness',
    },
    {
      transactionId: 'txn_003',
      requestId: 'req_003',
      amount: 18.75,
      status: 'pending',
      transactionDate: '2024-01-08T09:15:00Z',
      requesterName: 'E-commerce Analytics Co.',
      dataType: 'shopping',
    },
  ];

  const totalEarnings = sampleTransactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const pendingEarnings = sampleTransactions
    .filter(t => t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0);

  const getStatusColor = (status) => {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getDataTypeIcon = (type) => {
    const icons = {
      location: '📍',
      browsing: '🌐',
      shopping: '🛒',
      fitness: '💪',
      social: '📱',
    };
    return icons[type] || '📊';
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Earnings Dashboard</h1>
        <p className="text-text-secondary">
          Track your data monetization earnings and transaction history.
        </p>
      </div>

      {/* Earnings Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-text-secondary">Total Earnings</p>
              <p className="text-2xl font-bold text-text-primary">${totalEarnings.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-yellow-100">
              <Calendar className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-text-secondary">Pending</p>
              <p className="text-2xl font-bold text-text-primary">${pendingEarnings.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-primary bg-opacity-10">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-text-secondary">This Month</p>
              <p className="text-2xl font-bold text-text-primary">$59.25</p>
            </div>
          </div>
        </div>
      </div>

      {/* Time Frame Filter */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-2">
          {['week', 'month', 'quarter', 'year'].map((period) => (
            <button
              key={period}
              onClick={() => setTimeFrame(period)}
              className={`px-4 py-2 text-sm font-medium rounded-lg ${
                timeFrame === period
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
        
        <button className="btn-secondary flex items-center">
          <Download className="h-4 w-4 mr-2" />
          Export
        </button>
      </div>

      {/* Earnings Chart Placeholder */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Earnings Trend</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center text-text-secondary">
            <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>Earnings chart would be displayed here</p>
            <p className="text-sm">Showing upward trend with 34.6% growth</p>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-text-primary">Recent Transactions</h3>
          <button className="text-primary hover:text-opacity-80 text-sm">View All</button>
        </div>

        <div className="space-y-4">
          {sampleTransactions.map((transaction) => (
            <div
              key={transaction.transactionId}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="text-2xl">
                  {getDataTypeIcon(transaction.dataType)}
                </div>
                <div>
                  <h4 className="font-medium text-text-primary">
                    {transaction.requesterName}
                  </h4>
                  <p className="text-sm text-text-secondary">
                    {new Date(transaction.transactionDate).toLocaleDateString()} at{' '}
                    {new Date(transaction.transactionDate).toLocaleTimeString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                  {transaction.status}
                </span>
                <span className="font-semibold text-text-primary">
                  ${transaction.amount.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payout Information */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Payout Settings</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
            <div>
              <h4 className="font-medium text-text-primary">Automatic Payouts</h4>
              <p className="text-sm text-text-secondary">Receive payments when you reach $50</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-text-secondary">Next payout in</p>
              <p className="font-semibold text-text-primary">${(50 - totalEarnings).toFixed(2)}</p>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Payment Method</span>
            <span className="text-sm font-medium text-text-primary">Connected Wallet</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Payout Frequency</span>
            <span className="text-sm font-medium text-text-primary">Weekly (Thursdays)</span>
          </div>
        </div>
      </div>
    </div>
  );
}