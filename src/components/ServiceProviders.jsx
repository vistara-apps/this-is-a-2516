import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { 
  MapPin, 
  Star, 
  Phone, 
  Globe, 
  Navigation,
  Filter,
  DollarSign,
  Clock,
  Award
} from 'lucide-react'

export function ServiceProviders({ providers, vehicle }) {
  const [selectedService, setSelectedService] = useState('oil_change')
  const [sortBy, setSortBy] = useState('ratings')

  const serviceTypes = [
    { key: 'oil_change', label: 'Oil Change', avgCost: '$45-85' },
    { key: 'brake_service', label: 'Brake Service', avgCost: '$150-400' },
    { key: 'tire_service', label: 'Tire Service', avgCost: '$100-300' },
    { key: 'engine_diagnostics', label: 'Engine Diagnostics', avgCost: '$100-200' },
    { key: 'transmission', label: 'Transmission', avgCost: '$200-500' },
    { key: 'ac_service', label: 'AC Service', avgCost: '$100-250' }
  ]

  const sortedProviders = [...providers].sort((a, b) => {
    switch (sortBy) {
      case 'ratings':
        return b.ratings - a.ratings
      case 'distance':
        return 0 // Mock sorting by distance
      case 'price':
        return 0 // Mock sorting by price
      default:
        return 0
    }
  })

  const ServiceProviderCard = ({ provider }) => (
    <Card key={provider.providerId} className="hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-1">{provider.name}</h3>
          <div className="flex items-center gap-1 mb-2">
            <Star className="text-yellow-500 fill-current" size={16} />
            <span className="font-medium">{provider.ratings}</span>
            <span className="text-text-secondary">({provider.reviews} reviews)</span>
          </div>
          <div className="flex items-center gap-1 text-text-secondary mb-2">
            <MapPin size={14} />
            <span className="text-sm">{provider.address}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium mb-2">
            2.3 miles
          </div>
          <div className="text-xs text-text-secondary">Open until 6 PM</div>
        </div>
      </div>

      {/* Specialties */}
      <div className="mb-4">
        <p className="text-sm text-text-secondary mb-2">Specialties:</p>
        <div className="flex flex-wrap gap-1">
          {provider.specialties.slice(0, 3).map((specialty, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
            >
              {specialty}
            </span>
          ))}
          {provider.specialties.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              +{provider.specialties.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Pricing for selected service */}
      <div className="mb-4 p-3 bg-blue-50 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="font-medium">
            {serviceTypes.find(s => s.key === selectedService)?.label}
          </span>
          <span className="font-bold text-primary">
            {provider.pricingData.oilChange ? `$${provider.pricingData.oilChange}` : 'Quote needed'}
          </span>
        </div>
        <p className="text-xs text-text-secondary mt-1">Based on your vehicle</p>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <Button variant="primary" size="sm">
          Book Now
        </Button>
        <Button variant="outline" size="sm">
          <Phone size={14} className="mr-1" />
          Call
        </Button>
        <Button variant="outline" size="sm">
          <Navigation size={14} className="mr-1" />
          Directions
        </Button>
      </div>

      {/* Contact info */}
      <div className="mt-4 pt-4 border-t flex items-center gap-4 text-sm text-text-secondary">
        <div className="flex items-center gap-1">
          <Phone size={14} />
          <span>{provider.phone}</span>
        </div>
        {provider.website && (
          <div className="flex items-center gap-1">
            <Globe size={14} />
            <span>{provider.website}</span>
          </div>
        )}
      </div>
    </Card>
  )

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-semibold mb-2">Service Providers</h1>
        <p className="text-text-secondary">
          Find trusted mechanics and service shops near you
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Service Type Filter */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Filter size={16} />
            <h3 className="font-medium">Service Type</h3>
          </div>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full p-2 border rounded-lg"
          >
            {serviceTypes.map(service => (
              <option key={service.key} value={service.key}>
                {service.label} ({service.avgCost})
              </option>
            ))}
          </select>
        </Card>

        {/* Sort Options */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Award size={16} />
            <h3 className="font-medium">Sort By</h3>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full p-2 border rounded-lg"
          >
            <option value="ratings">Highest Rated</option>
            <option value="distance">Closest Distance</option>
            <option value="price">Best Price</option>
          </select>
        </Card>

        {/* Quick Stats */}
        <Card>
          <h3 className="font-medium mb-3">Quick Stats</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Providers found:</span>
              <span className="font-medium">{providers.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Avg. rating:</span>
              <span className="font-medium">4.7★</span>
            </div>
            <div className="flex justify-between">
              <span>Price range:</span>
              <span className="font-medium">$45-$500</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Service Providers List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {sortedProviders.map(provider => (
          <ServiceProviderCard key={provider.providerId} provider={provider} />
        ))}
      </div>

      {/* Map placeholder */}
      <Card variant="elevated">
        <div className="text-center py-12">
          <MapPin className="text-text-secondary mx-auto mb-4" size={48} />
          <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
          <p className="text-text-secondary mb-6">
            View all service providers on an interactive map with real-time traffic and directions
          </p>
          <Button variant="outline">
            <MapPin size={16} className="mr-2" />
            Open Map View
          </Button>
        </div>
      </Card>

      {/* Tips */}
      <Card className="mt-6">
        <h3 className="text-lg font-semibold mb-4">Tips for Choosing a Service Provider</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <Star className="text-yellow-500 mt-1" size={16} />
            <div>
              <h4 className="font-medium mb-1">Check Reviews</h4>
              <p className="text-sm text-text-secondary">
                Look for consistent positive feedback and recent reviews from other customers.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <DollarSign className="text-green-500 mt-1" size={16} />
            <div>
              <h4 className="font-medium mb-1">Compare Prices</h4>
              <p className="text-sm text-text-secondary">
                Get quotes from multiple providers to ensure fair pricing for your service.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Award className="text-blue-500 mt-1" size={16} />
            <div>
              <h4 className="font-medium mb-1">Verify Certifications</h4>
              <p className="text-sm text-text-secondary">
                Ensure the shop has proper certifications and trained technicians.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="text-purple-500 mt-1" size={16} />
            <div>
              <h4 className="font-medium mb-1">Check Availability</h4>
              <p className="text-sm text-text-secondary">
                Confirm service hours and appointment availability before booking.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}