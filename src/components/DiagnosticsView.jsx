import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { DiagnosticGauge } from './DiagnosticGauge'
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Settings, 
  Zap, 
  Droplets, 
  Thermometer,
  Gauge,
  Download,
  Refresh,
  Bluetooth,
  Wifi
} from 'lucide-react'

export function DiagnosticsView({ vehicle }) {
  const [isScanning, setIsScanning] = useState(false)
  const [lastScan, setLastScan] = useState(new Date())

  const diagnosticData = vehicle?.diagnosticData || {}
  
  const errorCodes = [
    { code: 'P0171', description: 'System Too Lean (Bank 1)', severity: 'medium', status: 'active' },
    { code: 'P0301', description: 'Cylinder 1 Misfire Detected', severity: 'high', status: 'pending' },
  ]

  const systemHealth = [
    {
      system: 'Engine',
      health: diagnosticData.engineHealth || 85,
      icon: Settings,
      color: 'green',
      details: 'Running efficiently, no major issues detected'
    },
    {
      system: 'Transmission',
      health: diagnosticData.transmission || 92,
      icon: Gauge,
      color: 'green',
      details: 'Smooth shifting, fluid levels optimal'
    },
    {
      system: 'Brake System',
      health: diagnosticData.brakeSystem || 78,
      icon: Activity,
      color: 'yellow',
      details: 'Pads showing wear, inspection recommended'
    },
    {
      system: 'Battery',
      health: diagnosticData.batteryLevel || 88,
      icon: Zap,
      color: 'green',
      details: 'Good charge capacity, connections clean'
    },
    {
      system: 'Cooling System',
      health: 91,
      icon: Thermometer,
      color: 'green',
      details: 'Temperature within normal range'
    },
    {
      system: 'Fuel System',
      health: diagnosticData.oilLife || 65,
      icon: Droplets,
      color: 'yellow',
      details: 'Oil change due soon, fuel pump normal'
    }
  ]

  const getHealthColor = (health) => {
    if (health >= 80) return 'text-green-600'
    if (health >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getHealthBg = (health) => {
    if (health >= 80) return 'bg-green-50'
    if (health >= 60) return 'bg-yellow-50'
    return 'bg-red-50'
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50'
      case 'medium': return 'text-yellow-600 bg-yellow-50'
      case 'low': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const handleScan = () => {
    setIsScanning(true)
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false)
      setLastScan(new Date())
    }, 3000)
  }

  const overallHealth = Math.round(
    systemHealth.reduce((sum, system) => sum + system.health, 0) / systemHealth.length
  )

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-semibold mb-2">Vehicle Diagnostics</h1>
        <p className="text-text-secondary">
          Real-time diagnostic analysis for your {vehicle?.year} {vehicle?.make} {vehicle?.model}
        </p>
      </div>

      {/* Overall Health Score */}
      <Card variant="elevated" className="text-center mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-1">
            <DiagnosticGauge score={overallHealth} size={150} />
            <h3 className="text-xl font-semibold mt-4">Overall Health</h3>
            <p className="text-text-secondary">
              Last scan: {lastScan.toLocaleDateString()} at {lastScan.toLocaleTimeString()}
            </p>
          </div>
          
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <CheckCircle className="text-green-600 mx-auto mb-2" size={24} />
                <p className="text-2xl font-bold text-green-600">4</p>
                <p className="text-sm text-green-700">Systems Normal</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <AlertTriangle className="text-yellow-600 mx-auto mb-2" size={24} />
                <p className="text-2xl font-bold text-yellow-600">2</p>
                <p className="text-sm text-yellow-700">Need Attention</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="primary" 
                onClick={handleScan} 
                disabled={isScanning}
                className="flex-1"
              >
                <Refresh size={16} className={`mr-2 ${isScanning ? 'animate-spin' : ''}`} />
                {isScanning ? 'Scanning...' : 'Run Diagnostic'}
              </Button>
              <Button variant="outline">
                <Download size={16} className="mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Connection Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Bluetooth className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold">OBD-II Connection</h3>
              <p className="text-sm text-text-secondary">Bluetooth ELM327 Adapter</p>
            </div>
            <div className="ml-auto">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
          </div>
          <div className="text-sm text-text-secondary">
            <p>Connected since: 2:45 PM</p>
            <p>Data refresh rate: Every 5 seconds</p>
          </div>
          <Button variant="outline" size="sm" className="mt-3">
            Configure Connection
          </Button>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Wifi className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold">Cloud Sync</h3>
              <p className="text-sm text-text-secondary">Real-time data backup</p>
            </div>
            <div className="ml-auto">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
          </div>
          <div className="text-sm text-text-secondary">
            <p>Last sync: {new Date().toLocaleTimeString()}</p>
            <p>Data stored: 847 MB</p>
          </div>
          <Button variant="outline" size="sm" className="mt-3">
            Sync Settings
          </Button>
        </Card>
      </div>

      {/* System Health Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-6">System Health</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {systemHealth.map((system, index) => {
            const Icon = system.icon
            return (
              <Card key={index} className={`${getHealthBg(system.health)} border`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${getHealthBg(system.health)}`}>
                    <Icon className={getHealthColor(system.health)} size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{system.system}</h3>
                    <p className={`text-lg font-bold ${getHealthColor(system.health)}`}>
                      {system.health}%
                    </p>
                  </div>
                </div>
                <p className="text-sm text-text-secondary">{system.details}</p>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        system.health >= 80 ? 'bg-green-500' :
                        system.health >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${system.health}%` }}
                    />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Error Codes */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Diagnostic Trouble Codes</h2>
          <Button variant="outline" size="sm">
            <Refresh size={14} className="mr-1" />
            Refresh Codes
          </Button>
        </div>
        
        {errorCodes.length > 0 ? (
          <div className="space-y-3">
            {errorCodes.map((error, index) => (
              <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                <div className={`px-3 py-1 rounded font-mono text-sm ${getSeverityColor(error.severity)}`}>
                  {error.code}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{error.description}</p>
                  <p className="text-sm text-text-secondary">
                    Status: {error.status} • Severity: {error.severity}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">View Details</Button>
                  <Button variant="outline" size="sm">Clear Code</Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <CheckCircle className="text-green-600 mx-auto mb-4" size={48} />
            <h3 className="text-lg font-semibold text-green-600 mb-2">No Error Codes</h3>
            <p className="text-text-secondary">
              Your vehicle is running without any diagnostic trouble codes.
            </p>
          </div>
        )}
      </Card>

      {/* Real-time Data */}
      <Card className="mt-6">
        <h2 className="text-xl font-semibold mb-6">Real-time Sensor Data</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-text-secondary">Engine RPM</p>
            <p className="text-2xl font-bold">2,150</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-text-secondary">Speed</p>
            <p className="text-2xl font-bold">45 mph</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-text-secondary">Coolant Temp</p>
            <p className="text-2xl font-bold">192°F</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-text-secondary">Fuel Level</p>
            <p className="text-2xl font-bold">78%</p>
          </div>
        </div>
      </Card>
    </div>
  )
}