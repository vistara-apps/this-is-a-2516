import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { VehicleProfile } from './components/VehicleProfile'
import { MaintenanceSchedule } from './components/MaintenanceSchedule'
import { ServiceProviders } from './components/ServiceProviders'
import { ServiceHistory } from './components/ServiceHistory'
import { DiagnosticsView } from './components/DiagnosticsView'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [user, setUser] = useState({
    userId: '1',
    email: 'demo@carpilot.ai',
    subscriptionTier: 'premium',
    preferences: {
      notifications: true,
      autoScheduling: true
    }
  })

  // Mock data for demo
  const [vehicles, setVehicles] = useState([
    {
      vehicleId: '1',
      userId: '1',
      vin: '1HGBH41JXMN109186',
      make: 'Honda',
      model: 'Civic',
      year: 2023,
      mileage: 15420,
      lastServiceDate: '2024-01-15',
      diagnosticData: {
        engineHealth: 85,
        brakeSystem: 78,
        transmission: 92,
        batteryLevel: 88,
        oilLife: 65
      },
      maintenanceHistory: [
        { date: '2024-01-15', service: 'Oil Change', mileage: 12000 },
        { date: '2023-10-20', service: 'Tire Rotation', mileage: 8500 }
      ]
    }
  ])

  const [serviceRecords, setServiceRecords] = useState([
    {
      recordId: '1',
      vehicleId: '1',
      serviceDate: '2024-01-15',
      mileageAtService: 12000,
      serviceDescription: 'Oil Change & Filter Replacement',
      cost: 89.99,
      receiptUrl: '/receipts/receipt-1.pdf',
      serviceProviderId: 'sp1'
    }
  ])

  const [serviceProviders] = useState([
    {
      providerId: 'sp1',
      name: 'Mike\'s Auto Service',
      address: '123 Main St, City, ST 12345',
      phone: '(555) 123-4567',
      website: 'mikesauto.com',
      ratings: 4.8,
      reviews: 127,
      specialties: ['Oil Changes', 'Brake Service', 'Engine Diagnostics'],
      pricingData: { oilChange: 89.99, brakeInspection: 49.99 }
    },
    {
      providerId: 'sp2',
      name: 'AutoCare Plus',
      address: '456 Oak Ave, City, ST 12345',
      phone: '(555) 987-6543',
      website: 'autocareplus.com',
      ratings: 4.6,
      reviews: 89,
      specialties: ['Transmission', 'AC Repair', 'Electrical'],
      pricingData: { transmission: 299.99, acService: 129.99 }
    }
  ])

  const currentVehicle = vehicles[0] // For demo, use first vehicle

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard vehicle={currentVehicle} />
      case 'vehicle':
        return (
          <VehicleProfile
            vehicle={currentVehicle}
            onUpdate={(updatedVehicle) => {
              setVehicles(prev => prev.map(v => 
                v.vehicleId === updatedVehicle.vehicleId ? updatedVehicle : v
              ))
            }}
          />
        )
      case 'maintenance':
        return <MaintenanceSchedule vehicle={currentVehicle} />
      case 'providers':
        return <ServiceProviders providers={serviceProviders} vehicle={currentVehicle} />
      case 'history':
        return (
          <ServiceHistory
            records={serviceRecords}
            providers={serviceProviders}
            vehicle={currentVehicle}
          />
        )
      case 'diagnostics':
        return <DiagnosticsView vehicle={currentVehicle} />
      default:
        return <Dashboard vehicle={currentVehicle} />
    }
  }

  return (
    <AppShell
      currentView={currentView}
      onViewChange={setCurrentView}
      user={user}
      vehicle={currentVehicle}
    >
      {renderCurrentView()}
    </AppShell>
  )
}

export default App