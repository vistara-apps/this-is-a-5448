import { useState } from 'react'
import { Search, Filter, DollarSign, Clock, Users, Building } from 'lucide-react'
import { usePaymentContext } from '../hooks/usePaymentContext'

export function Marketplace({ userData, onTransaction }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const { createSession } = usePaymentContext()

  // Mock data requests
  const [dataRequests] = useState([
    {
      requestId: '1',
      requesterId: 'TechCorp',
      title: 'Consumer Browsing Patterns Study',
      dataTypesRequested: ['Browsing Habits', 'Shopping Patterns'],
      purpose: 'Market research for improving user experience',
      offeredPrice: 25.00,
      participants: 156,
      timeframe: '30 days',
      description: 'We are looking for browsing and shopping data to understand consumer behavior patterns.',
      status: 'active',
      deadline: '2024-02-15',
      requirements: ['Age 18-65', 'Active online shopper', 'Consent to anonymized data sharing']
    },
    {
      requestId: '2',
      requesterId: 'HealthTech',
      title: 'Fitness and Wellness Analytics',
      dataTypesRequested: ['Fitness Data', 'Location Data'],
      purpose: 'Research for health and wellness app development',
      offeredPrice: 40.00,
      participants: 89,
      timeframe: '60 days',
      description: 'Seeking fitness tracking data and location patterns for wellness research.',
      status: 'active',
      deadline: '2024-02-20',
      requirements: ['Regular fitness activity', 'Smartphone usage', 'Health-conscious lifestyle']
    },
    {
      requestId: '3',
      requesterId: 'FinanceAI',
      title: 'Personal Finance Behavior Study',
      dataTypesRequested: ['Financial Patterns', 'Shopping Patterns'],
      purpose: 'AI model training for personal finance recommendations',
      offeredPrice: 60.00,
      participants: 234,
      timeframe: '90 days',
      description: 'Anonymous financial behavior data for developing better finance management tools.',
      status: 'active',
      deadline: '2024-03-01',
      requirements: ['Active bank account', 'Regular transactions', 'Credit card usage']
    },
    {
      requestId: '4',
      requesterId: 'SocialLabs',
      title: 'Social Media Engagement Research',
      dataTypesRequested: ['Social Media'],
      purpose: 'Academic research on social media behavior',
      offeredPrice: 15.00,
      participants: 412,
      timeframe: '14 days',
      description: 'Study social media engagement patterns for academic research purposes.',
      status: 'active',
      deadline: '2024-01-30',
      requirements: ['Active social media user', 'Age 18+', 'Regular posting activity']
    }
  ])

  const filteredRequests = dataRequests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.requesterId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || 
                         request.dataTypesRequested.some(type => 
                           type.toLowerCase().includes(filterType.toLowerCase())
                         )
    return matchesSearch && matchesFilter
  })

  const handleAcceptRequest = async (request) => {
    try {
      // Check if user has required data types
      const hasRequiredData = request.dataTypesRequested.some(reqType =>
        userData.some(data => 
          data.dataType === reqType && data.permissionLevel !== 'private'
        )
      )

      if (!hasRequiredData) {
        alert('You need to add and enable sharing for the required data types first.')
        return
      }

      // Process payment through wallet
      await createSession()

      // Create transaction
      onTransaction({
        requestId: request.requestId,
        dataPointId: userData.find(d => 
          request.dataTypesRequested.includes(d.dataType) && d.permissionLevel !== 'private'
        )?.dataPointId,
        amount: request.offeredPrice
      })

      alert(`Successfully accepted request! You'll earn $${request.offeredPrice}`)
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-display text-text-primary mb-2">Data Marketplace</h1>
        <p className="text-body text-text-secondary">
          Browse data requests from brands and researchers. Choose what to share and earn money.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search data requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-text-secondary" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-text-secondary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="all">All Data Types</option>
              <option value="browsing">Browsing Habits</option>
              <option value="shopping">Shopping Patterns</option>
              <option value="social">Social Media</option>
              <option value="fitness">Fitness Data</option>
              <option value="financial">Financial Patterns</option>
              <option value="location">Location Data</option>
            </select>
          </div>
        </div>
      </div>

      {/* Requests Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {filteredRequests.map((request) => (
          <div key={request.requestId} className="card hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-heading text-text-primary mb-1">{request.title}</h3>
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Building className="w-4 h-4" />
                  <span className="text-sm">{request.requesterId}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-accent">${request.offeredPrice}</div>
                <div className="text-sm text-text-secondary">per participant</div>
              </div>
            </div>

            <p className="text-text-secondary mb-4">{request.description}</p>

            <div className="space-y-3 mb-4">
              <div>
                <span className="text-sm font-medium text-text-primary">Data Types: </span>
                <span className="text-sm text-text-secondary">
                  {request.dataTypesRequested.join(', ')}
                </span>
              </div>
              
              <div>
                <span className="text-sm font-medium text-text-primary">Purpose: </span>
                <span className="text-sm text-text-secondary">{request.purpose}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{request.participants} participants</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{request.timeframe}</span>
              </div>
            </div>

            <div className="border-t border-text-secondary/10 pt-4">
              <div className="mb-3">
                <span className="text-sm font-medium text-text-primary">Requirements:</span>
                <ul className="text-sm text-text-secondary mt-1 space-y-1">
                  {request.requirements.map((req, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-text-secondary/50 rounded-full" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleAcceptRequest(request)}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                <DollarSign className="w-5 h-5" />
                <span>Accept Request - ${request.offeredPrice}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <div className="card text-center py-12">
          <Search className="w-16 h-16 text-text-secondary/50 mx-auto mb-4" />
          <h3 className="text-heading text-text-primary mb-2">No Requests Found</h3>
          <p className="text-text-secondary">
            Try adjusting your search terms or filters to find relevant data requests.
          </p>
        </div>
      )}
    </div>
  )
}