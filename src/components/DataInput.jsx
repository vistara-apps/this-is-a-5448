import React, { useState } from 'react';

export function DataInput({ variant = 'text', label, value, onChange, placeholder, options = [] }) {
  const [localValue, setLocalValue] = useState(value || '');

  const handleChange = (newValue) => {
    setLocalValue(newValue);
    onChange?.(newValue);
  };

  const baseClasses = "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent";

  switch (variant) {
    case 'text':
      return (
        <div className="space-y-2">
          {label && <label className="block text-sm font-medium text-text-primary">{label}</label>}
          <input
            type="text"
            value={localValue}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            className={baseClasses}
          />
        </div>
      );

    case 'boolean':
      return (
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={localValue}
            onChange={(e) => handleChange(e.target.checked)}
            className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
          />
          {label && <label className="text-sm font-medium text-text-primary">{label}</label>}
        </div>
      );

    case 'range':
      return (
        <div className="space-y-2">
          {label && <label className="block text-sm font-medium text-text-primary">{label}</label>}
          <div className="space-y-2">
            <input
              type="range"
              min={options.min || 0}
              max={options.max || 100}
              step={options.step || 1}
              value={localValue}
              onChange={(e) => handleChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-text-secondary">
              <span>{options.min || 0}</span>
              <span className="font-medium">{localValue}</span>
              <span>{options.max || 100}</span>
            </div>
          </div>
        </div>
      );

    case 'select':
      return (
        <div className="space-y-2">
          {label && <label className="block text-sm font-medium text-text-primary">{label}</label>}
          <select
            value={localValue}
            onChange={(e) => handleChange(e.target.value)}
            className={baseClasses}
          >
            <option value="">{placeholder || 'Select an option'}</option>
            {options.map((option, index) => (
              <option key={index} value={option.value || option}>
                {option.label || option}
              </option>
            ))}
          </select>
        </div>
      );

    default:
      return null;
  }
}