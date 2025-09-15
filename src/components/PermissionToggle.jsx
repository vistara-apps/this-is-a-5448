import React from 'react';
import { Shield, ShieldOff } from 'lucide-react';

export function PermissionToggle({ 
  variant = 'on', 
  label, 
  description, 
  onChange, 
  disabled = false 
}) {
  const isOn = variant === 'on';

  return (
    <div className="flex items-center justify-between p-4 bg-surface rounded-lg border border-gray-200">
      <div className="flex items-start space-x-3">
        <div className={`p-2 rounded-lg ${isOn ? 'bg-accent bg-opacity-10' : 'bg-gray-100'}`}>
          {isOn ? (
            <Shield className="h-5 w-5 text-accent" />
          ) : (
            <ShieldOff className="h-5 w-5 text-gray-400" />
          )}
        </div>
        <div>
          <h3 className="text-sm font-medium text-text-primary">{label}</h3>
          {description && (
            <p className="text-sm text-text-secondary mt-1">{description}</p>
          )}
        </div>
      </div>
      
      <button
        onClick={() => onChange?.(!isOn)}
        disabled={disabled}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
          isOn ? 'bg-accent' : 'bg-gray-200'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
            isOn ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}