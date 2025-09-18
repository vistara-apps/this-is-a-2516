import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { TextField } from './TextField'
import { Car, Upload, Save, Edit3 } from 'lucide-react'

export function VehicleProfile({ vehicle, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    vin: vehicle?.vin || '',
    make: vehicle?.make || '',
    model: vehicle?.model || '',
    year: vehicle?.year || new Date().getFullYear(),
    mileage: vehicle?.mileage || '',
    lastServiceDate: vehicle?.lastServiceDate || ''
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    const updatedVehicle = {
      ...vehicle,
      ...formData,
      year: parseInt(formData.year),
      mileage: parseInt(formData.mileage)
    }
    onUpdate(updatedVehicle)
    setIsEditing(false)
  }

  const handleVinDecode = async () => {
    if (formData.vin.length === 17) {
      // Mock VIN decoding - in real app, this would call NHTSA API
      const mockData = {
        make: 'Honda',
        model: 'Civic',
        year: 2023
      }
      setFormData(prev => ({ ...prev, ...mockData }))
    }
  }

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl lg:text-4xl font-semibold">Vehicle Profile</h1>
          <Button
            variant={isEditing ? 'secondary' : 'outline'}
            onClick={() => setIsEditing(!isEditing)}
          >
            <Edit3 size={16} className="mr-2" />
            {isEditing ? 'Cancel' : 'Edit'}
          </Button>
        </div>
        <p className="text-text-secondary">
          Manage your vehicle information and connect diagnostic tools
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vehicle Information */}
        <Card variant="elevated">
          <div className="flex items-center gap-2 mb-6">
            <Car className="text-primary" size={24} />
            <h2 className="text-xl font-semibold">Vehicle Information</h2>
          </div>

          <div className="space-y-4">
            <TextField
              label="VIN Number"
              value={formData.vin}
              onChange={(value) => handleInputChange('vin', value)}
              onBlur={handleVinDecode}
              disabled={!isEditing}
              placeholder="Enter 17-character VIN"
              maxLength={17}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                label="Make"
                value={formData.make}
                onChange={(value) => handleInputChange('make', value)}
                disabled={!isEditing}
                placeholder="e.g., Honda"
              />
              <TextField
                label="Model"
                value={formData.model}
                onChange={(value) => handleInputChange('model', value)}
                disabled={!isEditing}
                placeholder="e.g., Civic"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                label="Year"
                type="number"
                value={formData.year}
                onChange={(value) => handleInputChange('year', value)}
                disabled={!isEditing}
                min="1900"
                max={new Date().getFullYear() + 1}
              />
              <TextField
                label="Current Mileage"
                type="number"
                value={formData.mileage}
                onChange={(value) => handleInputChange('mileage', value)}
                disabled={!isEditing}
                placeholder="e.g., 15420"
              />
            </div>

            <TextField
              label="Last Service Date"
              type="date"
              value={formData.lastServiceDate}
              onChange={(value) => handleInputChange('lastServiceDate', value)}
              disabled={!isEditing}
            />

            {isEditing && (
              <div className="flex gap-3 pt-4">
                <Button variant="primary" onClick={handleSave}>
                  <Save size={16} className="mr-2" />
                  Save Changes
                </Button>
                <Button variant="secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Diagnostic Tools */}
        <Card variant="elevated">
          <h2 className="text-xl font-semibold mb-6">Diagnostic Tools</h2>
          
          <div className="space-y-6">
            {/* OBD-II Connection */}
            <div className="p-4 border rounded-lg">
              <h3 className="font-medium mb-2">OBD-II Connection</h3>
              <p className="text-sm text-text-secondary mb-4">
                Connect your Bluetooth or Wi-Fi OBD-II adapter for real-time diagnostics
              </p>
              <Button variant="outline" className="w-full">
                Connect OBD-II Device
              </Button>
            </div>

            {/* Upload Diagnostic Logs */}
            <div className="p-4 border rounded-lg">
              <h3 className="font-medium mb-2">Upload Diagnostic Logs</h3>
              <p className="text-sm text-text-secondary mb-4">
                Upload existing diagnostic reports or maintenance history
              </p>
              <Button variant="outline" className="w-full">
                <Upload size={16} className="mr-2" />
                Upload Files
              </Button>
            </div>

            {/* Photo Upload */}
            <div className="p-4 border rounded-lg">
              <h3 className="font-medium mb-2">Issue Documentation</h3>
              <p className="text-sm text-text-secondary mb-4">
                Take photos of any visible issues for AI analysis
              </p>
              <Button variant="outline" className="w-full">
                <Upload size={16} className="mr-2" />
                Upload Photos
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Current Vehicle Status */}
      {vehicle && (
        <Card className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Current Status</h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-text-secondary">Engine Health</p>
              <p className="text-lg font-bold text-green-600">
                {vehicle.diagnosticData?.engineHealth || 'N/A'}%
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-text-secondary">Brake System</p>
              <p className="text-lg font-bold text-yellow-600">
                {vehicle.diagnosticData?.brakeSystem || 'N/A'}%
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-text-secondary">Transmission</p>
              <p className="text-lg font-bold text-green-600">
                {vehicle.diagnosticData?.transmission || 'N/A'}%
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-text-secondary">Battery</p>
              <p className="text-lg font-bold text-blue-600">
                {vehicle.diagnosticData?.batteryLevel || 'N/A'}%
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-text-secondary">Oil Life</p>
              <p className="text-lg font-bold text-orange-600">
                {vehicle.diagnosticData?.oilLife || 'N/A'}%
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}