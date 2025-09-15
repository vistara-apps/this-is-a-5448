import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { PermissionToggle } from '../components/PermissionToggle';
import { DataInput } from '../components/DataInput';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';

export function DataManagement() {
  const { state, dispatch } = useAppContext();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDataPoint, setNewDataPoint] = useState({
    dataType: '',
    value: '',
    permissionLevel: 'limited',
  });

  const dataTypeOptions = [
    { value: 'location', label: 'Location Data' },
    { value: 'browsing', label: 'Browsing History' },
    { value: 'shopping', label: 'Shopping Behavior' },
    { value: 'fitness', label: 'Fitness Data' },
    { value: 'social', label: 'Social Media' },
  ];

  const permissionLevels = [
    { value: 'public', label: 'Public', description: 'Can be shared with any verified organization' },
    { value: 'limited', label: 'Limited', description: 'Only shared with selected partners' },
    { value: 'private', label: 'Private', description: 'Not available for sharing' },
  ];

  const handleAddDataPoint = () => {
    if (!newDataPoint.dataType || !newDataPoint.value) {
      alert('Please fill in all fields');
      return;
    }

    const dataPoint = {
      dataPointId: `dp_${Date.now()}`,
      userId: state.user.userId,
      dataType: newDataPoint.dataType,
      value: newDataPoint.value,
      permissionLevel: newDataPoint.permissionLevel,
      sharedWith: [],
      sharedUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };

    dispatch({ type: 'ADD_DATA_POINT', payload: dataPoint });
    setNewDataPoint({ dataType: '', value: '', permissionLevel: 'limited' });
    setShowAddModal(false);
  };

  const handleUpdatePermission = (dataPointId, newPermission) => {
    dispatch({
      type: 'UPDATE_DATA_POINT',
      payload: { dataPointId, permissionLevel: newPermission },
    });
  };

  const handleDeleteDataPoint = (dataPointId) => {
    if (confirm('Are you sure you want to delete this data point?')) {
      // Note: In a real app, you'd implement DELETE_DATA_POINT action
      console.log('Deleting data point:', dataPointId);
    }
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

  const getPermissionColor = (level) => {
    const colors = {
      public: 'bg-green-100 text-green-800',
      limited: 'bg-yellow-100 text-yellow-800',
      private: 'bg-red-100 text-red-800',
    };
    return colors[level] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">My Data</h1>
          <p className="text-text-secondary">
            Manage your data points and privacy settings.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Data Point
        </button>
      </div>

      {/* Data Points Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {state.dataPoints.map((dataPoint) => (
          <div key={dataPoint.dataPointId} className="card">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{getDataTypeIcon(dataPoint.dataType)}</span>
                <div>
                  <h3 className="font-semibold text-text-primary capitalize">
                    {dataPoint.dataType.replace(/([A-Z])/g, ' $1')}
                  </h3>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getPermissionColor(dataPoint.permissionLevel)}`}>
                    {dataPoint.permissionLevel}
                  </span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDeleteDataPoint(dataPoint.dataPointId)}
                  className="p-2 text-gray-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-sm text-text-secondary">
                <strong>Value:</strong> {dataPoint.value}
              </div>
              
              {dataPoint.sharedWith.length > 0 && (
                <div className="text-sm text-text-secondary">
                  <strong>Shared with:</strong> {dataPoint.sharedWith.join(', ')}
                </div>
              )}

              <div className="text-sm text-text-secondary">
                <strong>Shared until:</strong> {new Date(dataPoint.sharedUntil).toLocaleDateString()}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <h4 className="text-sm font-medium text-text-primary mb-2">Permission Level</h4>
              <div className="space-y-2">
                {permissionLevels.map((level) => (
                  <PermissionToggle
                    key={level.value}
                    variant={dataPoint.permissionLevel === level.value ? 'on' : 'off'}
                    label={level.label}
                    description={level.description}
                    onChange={(enabled) => {
                      if (enabled) {
                        handleUpdatePermission(dataPoint.dataPointId, level.value);
                      }
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {state.dataPoints.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Eye className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No data points yet</h3>
          <p className="text-text-secondary mb-6">
            Add your first data point to start monetizing your information.
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            Add Data Point
          </button>
        </div>
      )}

      {/* Add Data Point Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Add New Data Point</h3>
            
            <div className="space-y-4">
              <DataInput
                variant="select"
                label="Data Type"
                value={newDataPoint.dataType}
                onChange={(value) => setNewDataPoint(prev => ({ ...prev, dataType: value }))}
                options={dataTypeOptions}
                placeholder="Select data type"
              />
              
              <DataInput
                label="Data Value"
                value={newDataPoint.value}
                onChange={(value) => setNewDataPoint(prev => ({ ...prev, value }))}
                placeholder="Enter data value or description"
              />
              
              <DataInput
                variant="select"
                label="Permission Level"
                value={newDataPoint.permissionLevel}
                onChange={(value) => setNewDataPoint(prev => ({ ...prev, permissionLevel: value }))}
                options={permissionLevels}
              />
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleAddDataPoint}
                className="flex-1 btn-primary"
              >
                Add Data Point
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}