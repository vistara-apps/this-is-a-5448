import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { OfferCard } from '../components/OfferCard';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Search, Filter } from 'lucide-react';

export function Marketplace() {
  const { state, dispatch } = useAppContext();
  const { createSession } = usePaymentContext();
  const [processingRequest, setProcessingRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const sampleRequests = [
    {
      requestId: 'req_001',
      requesterName: 'Urban Planning Institute',
      purpose: 'City Traffic Analysis',
      dataTypesRequested: ['location', 'browsing'],
      offeredPrice: 15.00,
      duration: '30 days',
      anonymizationLevel: 'High',
      status: 'active',
    },
    {
      requestId: 'req_002',
      requesterName: 'Health Research Labs',
      purpose: 'Fitness Behavior Study',
      dataTypesRequested: ['fitness', 'location'],
      offeredPrice: 25.50,
      duration: '45 days',
      anonymizationLevel: 'Maximum',
      status: 'active',
    },
    {
      requestId: 'req_003',
      requesterName: 'E-commerce Analytics Co.',
      purpose: 'Consumer Preference Research',
      dataTypesRequested: ['shopping', 'browsing'],
      offeredPrice: 18.75,
      duration: '60 days',
      anonymizationLevel: 'High',
      status: 'active',
    },
    {
      requestId: 'req_004',
      requesterName: 'Social Media Insights',
      purpose: 'Content Engagement Analysis',
      dataTypesRequested: ['social', 'browsing'],
      offeredPrice: 12.00,
      duration: '21 days',
      anonymizationLevel: 'Medium',
      status: 'active',
    },
  ];

  const handleAcceptOffer = async (request) => {
    setProcessingRequest(request.requestId);
    
    try {
      // Simulate payment processing
      await createSession(`$${request.offeredPrice.toFixed(2)}`);
      
      // Create transaction
      const transaction = {
        transactionId: `txn_${Date.now()}`,
        userId: state.user.userId,
        requestId: request.requestId,
        amount: request.offeredPrice,
        status: 'completed',
        transactionDate: new Date().toISOString(),
      };

      dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
      
      // Update user earnings
      dispatch({
        type: 'SET_USER',
        payload: {
          totalEarnings: state.user.totalEarnings + request.offeredPrice,
        },
      });

      alert('Offer accepted successfully! Payment processed.');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment processing failed. Please try again.');
    } finally {
      setProcessingRequest(null);
    }
  };

  const handleDeclineOffer = (request) => {
    alert(`Declined offer from ${request.requesterName}`);
  };

  const filteredRequests = sampleRequests.filter(request => {
    const matchesSearch = request.requesterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.purpose.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterCategory === 'all' || 
                         request.dataTypesRequested.some(type => type === filterCategory);
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Data Marketplace</h1>
        <p className="text-text-secondary">
          Discover opportunities to monetize your data with trusted organizations.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search requests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none bg-white"
          >
            <option value="all">All Categories</option>
            <option value="location">Location</option>
            <option value="browsing">Browsing</option>
            <option value="shopping">Shopping</option>
            <option value="fitness">Fitness</option>
            <option value="social">Social</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card text-center">
          <p className="text-2xl font-bold text-primary">{filteredRequests.length}</p>
          <p className="text-sm text-text-secondary">Available Requests</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-accent">
            ${filteredRequests.reduce((sum, req) => sum + req.offeredPrice, 0).toFixed(2)}
          </p>
          <p className="text-sm text-text-secondary">Total Potential Earnings</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-green-600">
            ${(filteredRequests.reduce((sum, req) => sum + req.offeredPrice, 0) / filteredRequests.length || 0).toFixed(2)}
          </p>
          <p className="text-sm text-text-secondary">Average Offer</p>
        </div>
      </div>

      {/* Request Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRequests.map((request) => (
          <OfferCard
            key={request.requestId}
            request={request}
            onAccept={handleAcceptOffer}
            onDecline={handleDeclineOffer}
            isProcessing={processingRequest === request.requestId}
          />
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary">No requests match your current filters.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setFilterCategory('all');
            }}
            className="mt-4 text-primary hover:text-opacity-80"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}