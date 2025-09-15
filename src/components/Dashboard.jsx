import { 
  DollarSign, 
  Database, 
  ShoppingCart, 
  TrendingUp,
  Shield,
  Users,
  Calendar
} from 'lucide-react'

export function Dashboard({ user, userData, transactions }) {
  const totalEarnings = transactions.reduce((sum, t) => sum + t.amount, 0)
  const activeDataPoints = userData.filter(d => d.permissionLevel !== 'private').length
  const pendingRequests = 3 // Mock data
  
  const recentTransactions = transactions.slice(-3)
  const monthlyEarnings = Array.from({ length: 6 }, (_, i) => {
    const month = new Date()
    month.setMonth(month.getMonth() - i)
    return {
      month: month.toLocaleDateString('en-US', { month: 'short' }),
      amount: Math.random() * 50 + 10
    }
  }).reverse()

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="text-center md:text-left">
        <h1 className="text-display text-text-primary mb-2">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-body text-text-secondary">
          Monitor your data sharing and earnings from your personalized dashboard.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Earnings</p>
              <p className="text-2xl font-bold text-text-primary">${totalEarnings.toFixed(2)}</p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Active Data Points</p>
              <p className="text-2xl font-bold text-text-primary">{activeDataPoints}</p>
            </div>
            <Database className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Pending Requests</p>
              <p className="text-2xl font-bold text-text-primary">{pendingRequests}</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">This Month</p>
              <p className="text-2xl font-bold text-text-primary">
                ${monthlyEarnings[monthlyEarnings.length - 1]?.amount.toFixed(2) || '0.00'}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Earnings Chart */}
        <div className="card">
          <h3 className="text-heading text-text-primary mb-6">Monthly Earnings</h3>
          <div className="space-y-4">
            {monthlyEarnings.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-text-secondary">{item.month}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-text-secondary/20 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(item.amount / 60) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-text-primary w-12 text-right">
                    ${item.amount.toFixed(0)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-heading text-text-primary mb-6">Recent Transactions</h3>
          <div className="space-y-4">
            {recentTransactions.length > 0 ? (
              recentTransactions.map((transaction) => (
                <div key={transaction.transactionId} className="flex items-center justify-between p-3 bg-bg rounded-md">
                  <div>
                    <p className="font-medium text-text-primary">Data Request #{transaction.requestId}</p>
                    <p className="text-sm text-text-secondary">
                      {new Date(transaction.transactionDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="font-bold text-accent">+${transaction.amount.toFixed(2)}</span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-text-secondary/50 mx-auto mb-3" />
                <p className="text-text-secondary">No transactions yet</p>
                <p className="text-sm text-text-secondary">Start sharing data to see earnings here</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-heading text-text-primary mb-6">Quick Actions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-text-secondary/20 rounded-md hover:bg-text-secondary/5 transition-colors duration-200">
            <Shield className="w-6 h-6 text-primary" />
            <span className="font-medium text-text-primary">Review Privacy Settings</span>
          </button>
          
          <button className="flex items-center space-x-3 p-4 border border-text-secondary/20 rounded-md hover:bg-text-secondary/5 transition-colors duration-200">
            <Users className="w-6 h-6 text-accent" />
            <span className="font-medium text-text-primary">Browse Data Requests</span>
          </button>
          
          <button className="flex items-center space-x-3 p-4 border border-text-secondary/20 rounded-md hover:bg-text-secondary/5 transition-colors duration-200">
            <DollarSign className="w-6 h-6 text-primary" />
            <span className="font-medium text-text-primary">Request Payout</span>
          </button>
        </div>
      </div>
    </div>
  )
}