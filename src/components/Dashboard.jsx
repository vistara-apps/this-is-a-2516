import React from 'react'
import { DiagnosticGauge } from './DiagnosticGauge'
import { Card } from './Card'
import { Button } from './Button'
import {
  AlertTriangle,
  Calendar,
  MapPin,
  TrendingUp,
  Wrench,
  Zap,
  Droplets,
  Settings
} from 'lucide-react'

export function Dashboard({ vehicle }) {
  if (!vehicle) {
    return (
      <div className="p-4 lg:p-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold mb-4">No Vehicle Found</h2>
          <p className="text-text-secondary mb-6">Add your first vehicle to get started with CarPilot AI.</p>
          <Button variant="primary">Add Vehicle</Button>
        </div>
      </div>
    )
  }

  const diagnosticData = vehicle.diagnosticData
  const overallHealth = Math.round(
    (diagnosticData.engineHealth + diagnosticData.brakeSystem + 
     diagnosticData.transmission + diagnosticData.batteryLevel + 
     diagnosticData.oilLife) / 5
  )

  const urgentIssues = [
    { title: 'Oil Change Due', priority: 'medium', description: 'Oil life at 65%' },
    { title: 'Brake Inspection', priority: 'high', description: 'Brake system at 78%' }
  ]

  const upcomingMaintenance = [
    { service: 'Tire Rotation', dueIn: '2,580 miles', date: 'Est. Feb 15' },
    { service: 'Air Filter', dueIn: '4,580 miles', date: 'Est. Mar 20' },
    { service: 'Brake Fluid', dueIn: '9,580 miles', date: 'Est. Jun 15' }
  ]

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-semibold mb-2">
          Service Recommendations
        </h1>
        <p className="text-text-secondary">
          Recommendations & Analysis for your {vehicle.year} {vehicle.make} {vehicle.model}
        </p>
      </div>

      {/* Main diagnostic card */}
      <div className="mb-8">
        <Card variant="elevated" className="text-center">
          <div className="mb-6">
            <DiagnosticGauge score={overallHealth} size={120} />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Settings className="text-green-600" size={24} />
              </div>
              <p className="text-sm text-text-secondary">Engine Health</p>
              <p className="font-semibold">{diagnosticData.engineHealth}%</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Wrench className="text-yellow-600" size={24} />
              </div>
              <p className="text-sm text-text-secondary">Brake System</p>
              <p className="font-semibold">{diagnosticData.brakeSystem}%</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Zap className="text-blue-600" size={24} />
              </div>
              <p className="text-sm text-text-secondary">Battery</p>
              <p className="font-semibold">{diagnosticData.batteryLevel}%</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Droplets className="text-orange-600" size={24} />
              </div>
              <p className="text-sm text-text-secondary">Oil Life</p>
              <p className="font-semibold">{diagnosticData.oilLife}%</p>
            </div>
          </div>
          <Button variant="primary" className="w-full sm:w-auto">
            Run Full Diagnostic
          </Button>
        </Card>
      </div>

      {/* Priority issues and maintenance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Priority Issues */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="text-destructive" size={20} />
            <h3 className="text-lg font-semibold">Priority Issues</h3>
          </div>
          <div className="space-y-3">
            {urgentIssues.map((issue, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  issue.priority === 'high' ? 'bg-destructive' : 
                  issue.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                }`} />
                <div className="flex-1">
                  <p className="font-medium">{issue.title}</p>
                  <p className="text-sm text-text-secondary">{issue.description}</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            <MapPin size={16} className="mr-2" />
            Find Service Shops
          </Button>
        </Card>

        {/* Upcoming Maintenance */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="text-primary" size={20} />
            <h3 className="text-lg font-semibold">Upcoming Maintenance</h3>
          </div>
          <div className="space-y-3">
            {upcomingMaintenance.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{item.service}</p>
                  <p className="text-sm text-text-secondary">{item.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{item.dueIn}</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            <Calendar size={16} className="mr-2" />
            Schedule Maintenance
          </Button>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="text-center">
          <TrendingUp className="text-success mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold">{vehicle.mileage.toLocaleString()}</p>
          <p className="text-sm text-text-secondary">Total Miles</p>
        </Card>
        <Card className="text-center">
          <Calendar className="text-primary mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold">15</p>
          <p className="text-sm text-text-secondary">Days Since Service</p>
        </Card>
        <Card className="text-center">
          <Wrench className="text-accent mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold">$89</p>
          <p className="text-sm text-text-secondary">Last Service Cost</p>
        </Card>
        <Card className="text-center">
          <MapPin className="text-primary mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold">3</p>
          <p className="text-sm text-text-secondary">Nearby Shops</p>
        </Card>
      </div>
    </div>
  )
}