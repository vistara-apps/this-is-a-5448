import { useState } from 'react'
import { Plus, Shield, Eye, EyeOff, Edit, Trash2 } from 'lucide-react'

export function DataVault({ userData, onAddData, onUpdatePermission }) {
  const [showAddForm, setShowAddForm] = useState(false)
  const [newData, setNewData] = useState({
    dataType: '',
    value: '',
    customType: ''
  })

  const dataTypes = [
    'Location Data',
    'Browsing Habits', 
    'Shopping Patterns',
    'Social Media',
    'Fitness Data',
    'Financial Patterns',
    'Custom'
  ]

  const permissionLevels = [
    { id: 'private', label: 'Private', icon: EyeOff, color: 'text-text-secondary' },
    { id: 'anonymous', label: 'Anonymous Sharing', icon: Shield, color: 'text-accent' },
    { id: 'public', label: 'Public Sharing', icon: Eye, color: 'text-primary' }
  ]

  const handleAddData = () => {
    if (!newData.dataType || !newData.value) return
    
    const dataType = newData.dataType === 'Custom' ? newData.customType : newData.dataType
    onAddData({
      dataType,
      value: newData.value
    })
    
    setNewData({ dataType: '', value: '', customType: '' })
    setShowAddForm(false)
  }

  const getPermissionInfo = (level) => {
    return permissionLevels.find(p => p.id === level) || permissionLevels[0]
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-display text-text-primary mb-2">Data Vault</h1>
          <p className="text-body text-text-secondary">
            Manage your personal data and control sharing permissions with complete transparency.
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2 w-full sm:w-auto"
        >
          <Plus className="w-5 h-5" />
          <span>Add Data</span>
        </button>
      </div>

      {/* Add Data Form */}
      {showAddForm && (
        <div className="card animate-slide-up">
          <h3 className="text-heading text-text-primary mb-4">Add New Data Point</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Data Type
              </label>
              <select
                value={newData.dataType}
                onChange={(e) => setNewData(prev => ({ ...prev, dataType: e.target.value }))}
                className="input"
              >
                <option value="">Select data type</option>
                {dataTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {newData.dataType === 'Custom' && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Custom Data Type
                </label>
                <input
                  type="text"
                  value={newData.customType}
                  onChange={(e) => setNewData(prev => ({ ...prev, customType: e.target.value }))}
                  placeholder="Enter custom data type"
                  className="input"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Data Value
              </label>
              <textarea
                value={newData.value}
                onChange={(e) => setNewData(prev => ({ ...prev, value: e.target.value }))}
                placeholder="Enter your data value or description"
                rows="3"
                className="input resize-none"
              />
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setShowAddForm(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleAddData}
                disabled={!newData.dataType || !newData.value || (newData.dataType === 'Custom' && !newData.customType)}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Data List */}
      <div className="space-y-4">
        {userData.length > 0 ? (
          userData.map((dataPoint) => {
            const permissionInfo = getPermissionInfo(dataPoint.permissionLevel)
            const PermissionIcon = permissionInfo.icon
            
            return (
              <div key={dataPoint.dataPointId} className="card">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-text-primary">{dataPoint.dataType}</h3>
                      <div className={`flex items-center space-x-1 ${permissionInfo.color}`}>
                        <PermissionIcon className="w-4 h-4" />
                        <span className="text-sm font-medium">{permissionInfo.label}</span>
                      </div>
                    </div>
                    <p className="text-text-secondary">{dataPoint.value}</p>
                    {dataPoint.sharedWith.length > 0 && (
                      <p className="text-sm text-accent mt-1">
                        Shared with {dataPoint.sharedWith.length} organization(s)
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                    <select
                      value={dataPoint.permissionLevel}
                      onChange={(e) => onUpdatePermission(dataPoint.dataPointId, { permissionLevel: e.target.value })}
                      className="px-3 py-2 border border-text-secondary/20 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    >
                      {permissionLevels.map(level => (
                        <option key={level.id} value={level.id}>{level.label}</option>
                      ))}
                    </select>
                    
                    <div className="flex space-x-2">
                      <button className="p-2 text-text-secondary hover:text-primary transition-colors duration-200">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-text-secondary hover:text-red-500 transition-colors duration-200">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        ) : (
          <div className="card text-center py-12">
            <Shield className="w-16 h-16 text-text-secondary/50 mx-auto mb-4" />
            <h3 className="text-heading text-text-primary mb-2">No Data Added Yet</h3>
            <p className="text-text-secondary mb-6">
              Start by adding your first data point to begin monetizing your information.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Your First Data Point</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}