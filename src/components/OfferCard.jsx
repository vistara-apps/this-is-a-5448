import React from 'react';
import { Building2, Clock, DollarSign, Users } from 'lucide-react';

export function OfferCard({ 
  request, 
  onAccept, 
  onDecline, 
  isProcessing = false 
}) {
  const formatPrice = (price) => {
    return typeof price === 'number' ? `$${price.toFixed(2)}` : price;
  };

  const getDataTypeIcon = (type) => {
    switch (type) {
      case 'location':
        return '📍';
      case 'browsing':
        return '🌐';
      case 'shopping':
        return '🛒';
      case 'fitness':
        return '💪';
      default:
        return '📊';
    }
  };

  return (
    <div className="card hover:shadow-lg transition-shadow animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary bg-opacity-10 rounded-lg">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{request.requesterName}</h3>
            <p className="text-sm text-text-secondary">{request.purpose}</p>
          </div>
        </div>
        <span className="text-2xl font-bold text-accent">{formatPrice(request.offeredPrice)}</span>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Clock className="h-4 w-4" />
          <span>Duration: {request.duration || '30 days'}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Users className="h-4 w-4" />
          <span>Anonymization Level: {request.anonymizationLevel || 'High'}</span>
        </div>

        <div>
          <p className="text-sm font-medium text-text-primary mb-2">Requested Data Types:</p>
          <div className="flex flex-wrap gap-2">
            {request.dataTypesRequested.map((type, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
              >
                <span className="mr-1">{getDataTypeIcon(type)}</span>
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex space-x-3">
        <button
          onClick={() => onAccept(request)}
          disabled={isProcessing}
          className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? 'Processing...' : 'Accept Offer'}
        </button>
        <button
          onClick={() => onDecline(request)}
          disabled={isProcessing}
          className="flex-1 btn-secondary disabled:opacity-50"
        >
          Decline
        </button>
      </div>
    </div>
  );
}