import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { 
  Calendar, 
  FileText, 
  Download, 
  Plus, 
  Search,
  Filter,
  Wrench,
  DollarSign,
  MapPin
} from 'lucide-react'
import { format } from 'date-fns'

export function ServiceHistory({ records, providers, vehicle }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterYear, setFilterYear] = useState('all')

  // Generate additional mock records for demo
  const allRecords = [
    ...records,
    {
      recordId: '2',
      vehicleId: '1',
      serviceDate: '2023-10-20',
      mileageAtService: 8500,
      serviceDescription: 'Tire Rotation & Alignment',
      cost: 129.99,
      receiptUrl: '/receipts/receipt-2.pdf',
      serviceProviderId: 'sp2'
    },
    {
      recordId: '3',
      vehicleId: '1',
      serviceDate: '2023-07-15',
      mileageAtService: 5200,
      serviceDescription: 'Air Filter Replacement & Cabin Filter',
      cost: 67.50,
      receiptUrl: '/receipts/receipt-3.pdf',
      serviceProviderId: 'sp1'
    },
    {
      recordId: '4',
      vehicleId: '1',
      serviceDate: '2023-04-10',
      mileageAtService: 2800,
      serviceDescription: 'First Oil Change & Multi-Point Inspection',
      cost: 89.99,
      receiptUrl: '/receipts/receipt-4.pdf',
      serviceProviderId: 'sp1'
    }
  ]

  const years = [...new Set(allRecords.map(record => new Date(record.serviceDate).getFullYear()))]
  
  const filteredRecords = allRecords.filter(record => {
    const matchesSearch = record.serviceDescription.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesYear = filterYear === 'all' || new Date(record.serviceDate).getFullYear().toString() === filterYear
    return matchesSearch && matchesYear
  }).sort((a, b) => new Date(b.serviceDate) - new Date(a.serviceDate))

  const getProviderName = (providerId) => {
    const provider = providers.find(p => p.providerId === providerId)
    return provider ? provider.name : 'Unknown Provider'
  }

  const totalSpent = allRecords.reduce((sum, record) => sum + record.cost, 0)
  const avgCostPerService = totalSpent / allRecords.length

  const ServiceRecordCard = ({ record }) => (
    <Card key={record.recordId} className="hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-1">{record.serviceDescription}</h3>
          <div className="flex items-center gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{format(new Date(record.serviceDate), 'MMM dd, yyyy')}</span>
            </div>
            <div className="flex items-center gap-1">
              <Wrench size={14} />
              <span>{record.mileageAtService.toLocaleString()} miles</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-primary">${record.cost.toFixed(2)}</div>
          <div className="text-xs text-text-secondary">Service Cost</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center gap-1 text-text-secondary">
          <MapPin size={14} />
          <span className="text-sm">{getProviderName(record.serviceProviderId)}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" size="sm">
          <FileText size={14} className="mr-1" />
          View Details
        </Button>
        <Button variant="outline" size="sm">
          <Download size={14} className="mr-1" />
          Receipt
        </Button>
        <Button variant="outline" size="sm">
          Repeat Service
        </Button>
      </div>
    </Card>
  )

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-semibold mb-2">Service History</h1>
        <p className="text-text-secondary">
          Complete maintenance and repair history for your {vehicle?.year} {vehicle?.make} {vehicle?.model}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="text-center">
          <Wrench className="text-primary mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold">{allRecords.length}</p>
          <p className="text-sm text-text-secondary">Total Services</p>
        </Card>
        <Card className="text-center">
          <DollarSign className="text-green-600 mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold">${totalSpent.toFixed(0)}</p>
          <p className="text-sm text-text-secondary">Total Spent</p>
        </Card>
        <Card className="text-center">
          <Calendar className="text-blue-600 mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold">${avgCostPerService.toFixed(0)}</p>
          <p className="text-sm text-text-secondary">Avg per Service</p>
        </Card>
        <Card className="text-center">
          <FileText className="text-purple-600 mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold">
            {Math.round((new Date() - new Date(allRecords[allRecords.length - 1]?.serviceDate)) / (1000 * 60 * 60 * 24))}
          </p>
          <p className="text-sm text-text-secondary">Days Since Last</p>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-text-secondary" size={16} />
            <input
              type="text"
              placeholder="Search service history..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <select
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
            className="flex-1 p-2 border rounded-lg"
          >
            <option value="all">All Years</option>
            {years.map(year => (
              <option key={year} value={year.toString()}>{year}</option>
            ))}
          </select>
          <Button variant="outline">
            <Filter size={16} />
          </Button>
        </div>
      </div>

      {/* Service Records */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {filteredRecords.map(record => (
          <ServiceRecordCard key={record.recordId} record={record} />
        ))}
      </div>

      {filteredRecords.length === 0 && (
        <Card className="text-center py-12">
          <FileText className="text-text-secondary mx-auto mb-4" size={48} />
          <h3 className="text-xl font-semibold mb-2">No Records Found</h3>
          <p className="text-text-secondary">
            {searchTerm || filterYear !== 'all' 
              ? 'Try adjusting your search or filter criteria.'
              : 'Start tracking your vehicle\'s maintenance history.'
            }
          </p>
        </Card>
      )}

      {/* Add Record Button */}
      <Card variant="elevated" className="text-center">
        <Plus className="text-text-secondary mx-auto mb-4" size={48} />
        <h3 className="text-xl font-semibold mb-2">Add Service Record</h3>
        <p className="text-text-secondary mb-6">
          Manually add a service record or upload receipt for tracking
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="primary">
            <Plus size={16} className="mr-2" />
            Add Record
          </Button>
          <Button variant="outline">
            <Download size={16} className="mr-2" />
            Upload Receipt
          </Button>
        </div>
      </Card>

      {/* Maintenance Timeline */}
      <Card className="mt-6">
        <h3 className="text-lg font-semibold mb-4">Maintenance Timeline</h3>
        <div className="space-y-4">
          {allRecords.slice(0, 5).map((record, index) => (
            <div key={record.recordId} className="flex items-center gap-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-medium">{record.serviceDescription}</p>
                <p className="text-sm text-text-secondary">
                  {format(new Date(record.serviceDate), 'MMM dd, yyyy')} • {record.mileageAtService.toLocaleString()} miles
                </p>
              </div>
              <div className="text-right">
                <p className="font-medium">${record.cost.toFixed(2)}</p>
                <p className="text-xs text-text-secondary">{getProviderName(record.serviceProviderId)}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}