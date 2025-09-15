import { useState } from 'react'
import { CheckCircle, Shield, DollarSign, Users } from 'lucide-react'

export function Onboarding({ onUserCreated }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    acceptTerms: false,
    acceptPrivacy: false,
    selectedDataTypes: []
  })

  const dataTypes = [
    { id: 'location', name: 'Location Data', description: 'Anonymous location patterns' },
    { id: 'browsing', name: 'Browsing Habits', description: 'Website visits and preferences' },
    { id: 'shopping', name: 'Shopping Patterns', description: 'Purchase history and preferences' },
    { id: 'social', name: 'Social Media', description: 'Public social media activity' },
    { id: 'fitness', name: 'Fitness Data', description: 'Exercise and health metrics' },
    { id: 'financial', name: 'Financial Patterns', description: 'Spending categories and habits' }
  ]

  const handleDataTypeToggle = (dataTypeId) => {
    setFormData(prev => ({
      ...prev,
      selectedDataTypes: prev.selectedDataTypes.includes(dataTypeId)
        ? prev.selectedDataTypes.filter(id => id !== dataTypeId)
        : [...prev.selectedDataTypes, dataTypeId]
    }))
  }

  const handleComplete = () => {
    const newUser = {
      userId: Date.now().toString(),
      email: formData.email,
      firstName: formData.firstName,
      lastName: formData.lastName,
      kycStatus: 'pending',
      paymentInfo: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      selectedDataTypes: formData.selectedDataTypes
    }
    onUserCreated(newUser)
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-secondary">
              Step {step} of 3
            </span>
            <span className="text-sm font-medium text-text-secondary">
              {Math.round((step / 3) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-text-secondary/20 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        <div className="card animate-fade-in">
          {step === 1 && (
            <div>
              <div className="text-center mb-8">
                <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
                <h1 className="text-display text-text-primary mb-2">
                  Welcome to BytePlus Pro
                </h1>
                <p className="text-body text-text-secondary">
                  Securely share and monetize your personal data with complete control and transparency.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <Shield className="w-8 h-8 text-accent mx-auto mb-2" />
                  <h3 className="font-semibold text-text-primary mb-1">Secure & Private</h3>
                  <p className="text-sm text-text-secondary">Your data is encrypted and anonymized</p>
                </div>
                <div className="text-center">
                  <DollarSign className="w-8 h-8 text-accent mx-auto mb-2" />
                  <h3 className="font-semibold text-text-primary mb-1">Earn Money</h3>
                  <p className="text-sm text-text-secondary">Get paid for sharing your data</p>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 text-accent mx-auto mb-2" />
                  <h3 className="font-semibold text-text-primary mb-1">You Control</h3>
                  <p className="text-sm text-text-secondary">Choose what to share and with whom</p>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="btn-primary w-full"
              >
                Get Started
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-heading text-text-primary mb-6">Create Your Account</h2>
              
              <div className="space-y-4 mb-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="input"
                      value={formData.firstName}
                      onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="input"
                      value={formData.lastName}
                      onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="input"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.acceptTerms}
                    onChange={(e) => setFormData(prev => ({ ...prev, acceptTerms: e.target.checked }))}
                    className="mt-1 w-4 h-4 text-primary border-text-secondary/30 rounded focus:ring-primary"
                  />
                  <span className="text-sm text-text-secondary">
                    I agree to the <a href="#" className="text-primary hover:underline">Terms of Service</a>
                  </span>
                </label>
                
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.acceptPrivacy}
                    onChange={(e) => setFormData(prev => ({ ...prev, acceptPrivacy: e.target.checked }))}
                    className="mt-1 w-4 h-4 text-primary border-text-secondary/30 rounded focus:ring-primary"
                  />
                  <span className="text-sm text-text-secondary">
                    I acknowledge the <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                  </span>
                </label>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep(1)}
                  className="btn-secondary flex-1"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.acceptTerms || !formData.acceptPrivacy}
                  className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-heading text-text-primary mb-2">Choose Your Data Types</h2>
              <p className="text-text-secondary mb-6">
                Select the types of data you're willing to share. You can change these settings anytime.
              </p>

              <div className="space-y-4 mb-8">
                {dataTypes.map((dataType) => (
                  <label
                    key={dataType.id}
                    className="flex items-start space-x-3 p-4 border border-text-secondary/20 rounded-md hover:bg-text-secondary/5 cursor-pointer transition-colors duration-200"
                  >
                    <input
                      type="checkbox"
                      checked={formData.selectedDataTypes.includes(dataType.id)}
                      onChange={() => handleDataTypeToggle(dataType.id)}
                      className="mt-1 w-4 h-4 text-primary border-text-secondary/30 rounded focus:ring-primary"
                    />
                    <div>
                      <div className="font-medium text-text-primary">{dataType.name}</div>
                      <div className="text-sm text-text-secondary">{dataType.description}</div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep(2)}
                  className="btn-secondary flex-1"
                >
                  Back
                </button>
                <button
                  onClick={handleComplete}
                  className="btn-primary flex-1"
                >
                  Complete Setup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}