import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { AppShell } from '../components/AppShell';
import { DataInput } from '../components/DataInput';
import { PermissionToggle } from '../components/PermissionToggle';
import { Check, ArrowRight, Shield, Lock, DollarSign } from 'lucide-react';

const onboardingSteps = [
  {
    id: 'welcome',
    title: 'Welcome to BytePlus Pro',
    description: 'Take control of your data and earn from it securely.',
  },
  {
    id: 'profile',
    title: 'Create Your Profile',
    description: 'Tell us a bit about yourself to get started.',
  },
  {
    id: 'data-types',
    title: 'Choose Your Data Types',
    description: 'Select what types of data you\'re willing to share.',
  },
  {
    id: 'privacy',
    title: 'Privacy Settings',
    description: 'Configure your privacy and security preferences.',
  },
  {
    id: 'complete',
    title: 'You\'re All Set!',
    description: 'Start earning from your data today.',
  },
];

const dataTypes = [
  { id: 'location', name: 'Location Data', description: 'Places you visit and travel patterns', icon: '📍' },
  { id: 'browsing', name: 'Browsing History', description: 'Websites you visit and online activity', icon: '🌐' },
  { id: 'shopping', name: 'Shopping Behavior', description: 'Purchase history and preferences', icon: '🛒' },
  { id: 'fitness', name: 'Fitness Data', description: 'Activity levels and health metrics', icon: '💪' },
  { id: 'social', name: 'Social Media', description: 'Public social media activity', icon: '📱' },
];

export function Onboarding() {
  const { dispatch } = useAppContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    selectedDataTypes: [],
    privacySettings: {
      highAnonymization: true,
      limitedSharing: true,
      dataRetention: 30,
    },
  });

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleComplete = () => {
    // Generate sample data points based on selected types
    const dataPoints = formData.selectedDataTypes.map((type, index) => ({
      dataPointId: `dp_${Date.now()}_${index}`,
      userId: 'user_1',
      dataType: type,
      value: `Sample ${type} data`,
      permissionLevel: 'limited',
      sharedWith: [],
      sharedUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    }));

    dispatch({
      type: 'SET_USER',
      payload: {
        userId: 'user_1',
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        kycStatus: 'verified',
        isOnboarded: true,
      },
    });

    dataPoints.forEach(dp => {
      dispatch({ type: 'ADD_DATA_POINT', payload: dp });
    });

    dispatch({ type: 'COMPLETE_ONBOARDING' });
  };

  const renderStepContent = () => {
    const step = onboardingSteps[currentStep];

    switch (step.id) {
      case 'welcome':
        return (
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-extrabold text-text-primary">BytePlus Pro</h1>
              <p className="text-xl text-text-secondary">Securely share and monetize your personal data</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="mx-auto w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold">Secure & Private</h3>
                <p className="text-sm text-text-secondary">Your data is encrypted and anonymized</p>
              </div>
              
              <div className="space-y-3">
                <div className="mx-auto w-16 h-16 bg-accent bg-opacity-10 rounded-full flex items-center justify-center">
                  <Lock className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-semibold">You're in Control</h3>
                <p className="text-sm text-text-secondary">Choose what to share and with whom</p>
              </div>
              
              <div className="space-y-3">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold">Earn Money</h3>
                <p className="text-sm text-text-secondary">Get paid for your valuable data</p>
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6 max-w-md mx-auto">
            <DataInput
              label="First Name"
              value={formData.firstName}
              onChange={(value) => setFormData(prev => ({ ...prev, firstName: value }))}
              placeholder="Enter your first name"
            />
            <DataInput
              label="Last Name"
              value={formData.lastName}
              onChange={(value) => setFormData(prev => ({ ...prev, lastName: value }))}
              placeholder="Enter your last name"
            />
            <DataInput
              label="Email Address"
              value={formData.email}
              onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
              placeholder="Enter your email"
            />
          </div>
        );

      case 'data-types':
        return (
          <div className="space-y-4">
            <p className="text-center text-text-secondary mb-6">
              Choose the types of data you're comfortable sharing. You can always change this later.
            </p>
            <div className="grid gap-4">
              {dataTypes.map((type) => (
                <div key={type.id} className="border border-gray-200 rounded-lg p-4">
                  <PermissionToggle
                    variant={formData.selectedDataTypes.includes(type.id) ? 'on' : 'off'}
                    label={`${type.icon} ${type.name}`}
                    description={type.description}
                    onChange={(enabled) => {
                      if (enabled) {
                        setFormData(prev => ({
                          ...prev,
                          selectedDataTypes: [...prev.selectedDataTypes, type.id]
                        }));
                      } else {
                        setFormData(prev => ({
                          ...prev,
                          selectedDataTypes: prev.selectedDataTypes.filter(id => id !== type.id)
                        }));
                      }
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-6 max-w-lg mx-auto">
            <PermissionToggle
              variant={formData.privacySettings.highAnonymization ? 'on' : 'off'}
              label="High Anonymization"
              description="Use advanced techniques to protect your identity"
              onChange={(enabled) => setFormData(prev => ({
                ...prev,
                privacySettings: { ...prev.privacySettings, highAnonymization: enabled }
              }))}
            />
            
            <PermissionToggle
              variant={formData.privacySettings.limitedSharing ? 'on' : 'off'}
              label="Limited Sharing"
              description="Only share with verified, reputable organizations"
              onChange={(enabled) => setFormData(prev => ({
                ...prev,
                privacySettings: { ...prev.privacySettings, limitedSharing: enabled }
              }))}
            />
            
            <div className="space-y-3">
              <DataInput
                variant="range"
                label="Data Retention Period (days)"
                value={formData.privacySettings.dataRetention}
                onChange={(value) => setFormData(prev => ({
                  ...prev,
                  privacySettings: { ...prev.privacySettings, dataRetention: value }
                }))}
                options={{ min: 7, max: 365, step: 1 }}
              />
            </div>
          </div>
        );

      case 'complete':
        return (
          <div className="text-center space-y-6">
            <div className="mx-auto w-20 h-20 bg-accent rounded-full flex items-center justify-center">
              <Check className="h-10 w-10 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Welcome aboard!</h2>
              <p className="text-text-secondary">
                Your account is set up and ready. You can start earning from your data immediately.
              </p>
            </div>
            <div className="bg-accent bg-opacity-10 rounded-lg p-6">
              <h3 className="font-semibold text-accent mb-2">What's Next?</h3>
              <ul className="text-sm text-text-secondary space-y-1">
                <li>• Browse available data requests in the marketplace</li>
                <li>• Monitor your earnings in the dashboard</li>
                <li>• Adjust your privacy settings anytime</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AppShell variant="navOnly">
      <div className="min-h-screen flex items-center justify-center py-12">
        <div className="w-full max-w-4xl">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-text-secondary">
                Step {currentStep + 1} of {onboardingSteps.length}
              </span>
              <span className="text-sm text-text-secondary">
                {Math.round(((currentStep + 1) / onboardingSteps.length) * 100)}% Complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / onboardingSteps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step content */}
          <div className="card">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                {onboardingSteps[currentStep].title}
              </h2>
              <p className="text-text-secondary">
                {onboardingSteps[currentStep].description}
              </p>
            </div>

            {renderStepContent()}

            {/* Navigation */}
            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              {currentStep === onboardingSteps.length - 1 ? (
                <button onClick={handleComplete} className="btn-primary">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              ) : (
                <button onClick={handleNext} className="btn-primary">
                  Next <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}