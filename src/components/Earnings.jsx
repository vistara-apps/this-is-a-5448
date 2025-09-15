import { useState } from 'react'
import { DollarSign, TrendingUp, Calendar, Download, CreditCard } from 'lucide-react'

export function Earnings({ transactions, user }) {
  const [timeframe, setTimeframe] = useState('all')

  const totalEarnings = transactions.reduce((sum, t) => sum + t.amount, 0)
  const pendingEarnings = totalEarnings * 0.1 // Mock pending amount
  const availableForPayout = totalEarnings - pendingEarnings

  const monthlyStats = Array.from({ length: 6 }, (_, i) => {
    const month = new Date()
    month.setMonth(month.getMonth() - i)
    const monthTransactions = transactions.filter(t => {
      const transactionMonth = new Date(t.transactionDate).getMonth()
      return transactionMonth === month.getMonth()
    })
    return {
      month: month.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      amount: monthTransactions.reduce((sum, t) => sum + t.amount, 0),
      count: monthTransactions.length
    }
  }).reverse()

  const filteredTransactions = transactions.filter(transaction => {
    if (timeframe === 'all') return true
    
    const transactionDate = new Date(transaction.transactionDate)
    const now = new Date()
    
    switch (timeframe) {
      case 'week':
        return (now - transactionDate) <= 7 * 24 * 60 * 60 * 1000
      case 'month':
        return (now - transactionDate) <= 30 * 24 * 60 * 60 * 1000
      case 'quarter':
        return (now - transactionDate) <= 90 * 24 * 60 * 60 * 1000
      default:
        return true
    }
  })

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-display text-text-primary mb-2">Earnings Dashboard</h1>
        <p className="text-body text-text-secondary">
          Track your data monetization earnings and manage payouts.
        </p>
      </div>

      {/* Earnings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-secondary">Total Earnings</span>
            <DollarSign className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold text-text-primary">${totalEarnings.toFixed(2)}</div>
          <div className="text-sm text-accent mt-1">+12.5% from last month</div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-secondary">Available for Payout</span>
            <CreditCard className="w-5 h-5 text-primary" />
          </div>
          <div className="text-3xl font-bold text-text-primary">${availableForPayout.toFixed(2)}</div>
          <div className="text-sm text-text-secondary mt-1">Ready to withdraw</div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-secondary">This Month</span>
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold text-text-primary">
            ${monthlyStats[monthlyStats.length - 1]?.amount.toFixed(2) || '0.00'}
          </div>
          <div className="text-sm text-text-secondary mt-1">
            {monthlyStats[monthlyStats.length - 1]?.count || 0} transactions
          </div>
        </div>
      </div>

      {/* Monthly Chart */}
      <div className="card">
        <h3 className="text-heading text-text-primary mb-6">Monthly Earnings Trend</h3>
        <div className="space-y-4">
          {monthlyStats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm font-medium text-text-secondary w-20">{stat.month}</span>
              <div className="flex-1 mx-4">
                <div className="w-full bg-text-secondary/20 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-500"
                    style={{ width: `${Math.max((stat.amount / Math.max(...monthlyStats.map(s => s.amount))) * 100, 2)}%` }}
                  />
                </div>
              </div>
              <div className="text-right w-20">
                <div className="text-sm font-bold text-text-primary">${stat.amount.toFixed(2)}</div>
                <div className="text-xs text-text-secondary">{stat.count} txns</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Transaction History */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-heading text-text-primary">Transaction History</h3>
            <div className="flex items-center space-x-3">
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="px-3 py-2 border border-text-secondary/20 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="all">All Time</option>
                <option value="week">Past Week</option>
                <option value="month">Past Month</option>
                <option value="quarter">Past Quarter</option>
              </select>
              <button className="p-2 text-text-secondary hover:text-primary transition-colors duration-200">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <div key={transaction.transactionId} className="flex items-center justify-between p-3 bg-bg rounded-md">
                  <div>
                    <div className="font-medium text-text-primary">
                      Request #{transaction.requestId}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {new Date(transaction.transactionDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-accent">+${transaction.amount.toFixed(2)}</div>
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      transaction.status === 'completed' 
                        ? 'bg-accent/10 text-accent' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {transaction.status}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-text-secondary/50 mx-auto mb-3" />
                <p className="text-text-secondary">No transactions found</p>
                <p className="text-sm text-text-secondary">
                  {timeframe === 'all' ? 'Start sharing data to see earnings' : 'Try a different time period'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Payout Options */}
        <div className="card">
          <h3 className="text-heading text-text-primary mb-6">Payout Options</h3>
          
          <div className="space-y-4 mb-6">
            <div className="p-4 border border-text-secondary/20 rounded-md">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-text-primary">Bank Transfer (ACH)</span>
                <span className="text-sm text-accent">Free</span>
              </div>
              <p className="text-sm text-text-secondary">2-3 business days processing time</p>
            </div>

            <div className="p-4 border border-text-secondary/20 rounded-md">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-text-primary">PayPal</span>
                <span className="text-sm text-text-secondary">2.9% fee</span>
              </div>
              <p className="text-sm text-text-secondary">Instant transfer available</p>
            </div>

            <div className="p-4 border border-text-secondary/20 rounded-md">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-text-primary">Crypto Wallet</span>
                <span className="text-sm text-accent">Low fees</span>
              </div>
              <p className="text-sm text-text-secondary">Send to your connected wallet</p>
            </div>
          </div>

          <div className="space-y-3">
            <button 
              className="btn-primary w-full"
              disabled={availableForPayout < 10}
            >
              Request Payout - ${availableForPayout.toFixed(2)}
            </button>
            
            {availableForPayout < 10 && (
              <p className="text-sm text-text-secondary text-center">
                Minimum payout amount is $10.00
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}