import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { Calendar, Clock, AlertTriangle, CheckCircle, Plus } from 'lucide-react'
import { format, addDays, addMonths } from 'date-fns'

export function MaintenanceSchedule({ vehicle }) {
  const [selectedFilter, setSelectedFilter] = useState('all')

  // Generate maintenance schedule based on vehicle data
  const generateMaintenanceItems = () => {
    if (!vehicle) return []

    const currentMileage = vehicle.mileage
    const items = [
      {
        id: '1',
        service: 'Oil Change',
        currentStatus: 'due_soon',
        dueAt: currentMileage + 580,
        dueMiles: 580,
        estimatedDate: format(addDays(new Date(), 15), 'MMM dd, yyyy'),
        priority: 'high',
        cost: '$45-85',
        description: 'Engine oil and filter replacement',
        interval: 5000
      },
      {
        id: '2',
        service: 'Tire Rotation',
        currentStatus: 'upcoming',
        dueAt: currentMileage + 2580,
        dueMiles: 2580,
        estimatedDate: format(addMonths(new Date(), 2), 'MMM dd, yyyy'),
        priority: 'medium',
        cost: '$25-50',
        description: 'Rotate tires for even wear',
        interval: 7500
      },
      {
        id: '3',
        service: 'Air Filter Replacement',
        currentStatus: 'upcoming',
        dueAt: currentMileage + 4580,
        dueMiles: 4580,
        estimatedDate: format(addMonths(new Date(), 3), 'MMM dd, yyyy'),
        priority: 'medium',
        cost: '$15-35',
        description: 'Replace engine air filter',
        interval: 12000
      },
      {
        id: '4',
        service: 'Brake Inspection',
        currentStatus: 'due_soon',
        dueAt: currentMileage + 1200,
        dueMiles: 1200,
        estimatedDate: format(addDays(new Date(), 30), 'MMM dd, yyyy'),
        priority: 'high',
        cost: '$50-100',
        description: 'Inspect brake pads and rotors',
        interval: 15000
      },
      {
        id: '5',
        service: 'Coolant Flush',
        currentStatus: 'upcoming',
        dueAt: currentMileage + 14580,
        dueMiles: 14580,
        estimatedDate: format(addMonths(new Date(), 12), 'MMM dd, yyyy'),
        priority: 'low',
        cost: '$100-150',
        description: 'Replace engine coolant',
        interval: 30000
      }
    ]

    return items.sort((a, b) => a.dueMiles - b.dueMiles)
  }

  const maintenanceItems = generateMaintenanceItems()

  const filteredItems = maintenanceItems.filter(item => {
    if (selectedFilter === 'all') return true
    return item.currentStatus === selectedFilter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'due_soon': return 'text-destructive'
      case 'upcoming': return 'text-yellow-600'
      case 'completed': return 'text-success'
      default: return 'text-text-secondary'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'due_soon': return <AlertTriangle size={16} />
      case 'upcoming': return <Clock size={16} />
      case 'completed': return <CheckCircle size={16} />
      default: return <Calendar size={16} />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-semibold mb-2">Maintenance Schedule</h1>
        <p className="text-text-secondary">
          Personalized maintenance plan for your {vehicle?.year} {vehicle?.make} {vehicle?.model}
        </p>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { key: 'all', label: 'All Items' },
          { key: 'due_soon', label: 'Due Soon' },
          { key: 'upcoming', label: 'Upcoming' },
          { key: 'completed', label: 'Completed' }
        ].map(filter => (
          <Button
            key={filter.key}
            variant={selectedFilter === filter.key ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter(filter.key)}
          >
            {filter.label}
          </Button>
        ))}
      </div>

      {/* Maintenance Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {filteredItems.map(item => (
          <Card key={item.id} className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className={getStatusColor(item.currentStatus)}>
                  {getStatusIcon(item.currentStatus)}
                </span>
                <h3 className="text-lg font-semibold">{item.service}</h3>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(item.priority)}`}>
                {item.priority}
              </span>
            </div>

            <p className="text-text-secondary mb-4">{item.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-text-secondary">Due In</p>
                <p className="font-semibold">{item.dueMiles.toLocaleString()} miles</p>
              </div>
              <div>
                <p className="text-sm text-text-secondary">Estimated Date</p>
                <p className="font-semibold">{item.estimatedDate}</p>
              </div>
              <div>
                <p className="text-sm text-text-secondary">Estimated Cost</p>
                <p className="font-semibold">{item.cost}</p>
              </div>
              <div>
                <p className="text-sm text-text-secondary">Service Interval</p>
                <p className="font-semibold">{item.interval.toLocaleString()} mi</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="primary" size="sm" className="flex-1">
                Schedule Service
              </Button>
              <Button variant="outline" size="sm">
                Get Quote
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Custom Maintenance Item */}
      <Card variant="elevated">
        <div className="text-center py-8">
          <Plus className="text-text-secondary mx-auto mb-4" size={48} />
          <h3 className="text-xl font-semibold mb-2">Add Custom Maintenance</h3>
          <p className="text-text-secondary mb-6">
            Schedule custom maintenance or track additional services
          </p>
          <Button variant="outline">
            <Plus size={16} className="mr-2" />
            Add Custom Item
          </Button>
        </div>
      </Card>

      {/* Maintenance Tips */}
      <Card className="mt-6">
        <h3 className="text-lg font-semibold mb-4">Maintenance Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Regular Oil Changes</h4>
            <p className="text-sm text-blue-700">
              Change your oil every 5,000-7,500 miles or follow manufacturer recommendations for optimal engine health.
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Tire Maintenance</h4>
            <p className="text-sm text-green-700">
              Rotate tires every 7,500 miles and check pressure monthly to ensure even wear and better fuel economy.
            </p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg">
            <h4 className="font-medium text-yellow-900 mb-2">Brake Safety</h4>
            <p className="text-sm text-yellow-700">
              Have brakes inspected annually or if you notice squealing, grinding, or reduced stopping power.
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-medium text-purple-900 mb-2">Fluid Levels</h4>
            <p className="text-sm text-purple-700">
              Check and maintain proper levels of oil, coolant, brake fluid, and transmission fluid regularly.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}