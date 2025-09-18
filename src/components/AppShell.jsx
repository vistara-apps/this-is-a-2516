import React, { useState } from 'react'
import {
  Car,
  Home,
  Calendar,
  MapPin,
  History,
  Activity,
  Menu,
  X,
  Bell,
  Settings,
  User
} from 'lucide-react'

export function AppShell({ children, currentView, onViewChange, user, vehicle }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'vehicle', name: 'Vehicle Profile', icon: Car },
    { id: 'diagnostics', name: 'Diagnostics', icon: Activity },
    { id: 'maintenance', name: 'Maintenance', icon: Calendar },
    { id: 'providers', name: 'Service Shops', icon: MapPin },
    { id: 'history', name: 'Service History', icon: History },
  ]

  const NavItem = ({ item, isMobile = false }) => {
    const Icon = item.icon
    const isActive = currentView === item.id
    
    return (
      <button
        onClick={() => {
          onViewChange(item.id)
          if (isMobile) setSidebarOpen(false)
        }}
        className={`
          w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150
          ${isActive 
            ? 'bg-primary text-white' 
            : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
          }
        `}
      >
        <Icon size={20} />
        <span className={isMobile ? 'block' : 'hidden lg:block'}>{item.name}</span>
      </button>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile header */}
      <div className="lg:hidden bg-surface border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-2 rounded-lg hover:bg-gray-50"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-bold">CarPilot AI</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-gray-50">
              <Bell size={20} />
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-50">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64 bg-surface shadow-dialog animate-slide-up">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">CarPilot AI</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-50"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="p-4 space-y-2">
              {navigation.map((item) => (
                <NavItem key={item.id} item={item} isMobile />
              ))}
            </nav>
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user.email}</p>
                  <p className="text-xs text-text-secondary capitalize">{user.subscriptionTier}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex">
        {/* Desktop sidebar */}
        <div className="hidden lg:block w-64 bg-surface h-screen sticky top-0 border-r">
          <div className="p-6 border-b">
            <h1 className="text-2xl font-bold">CarPilot AI</h1>
            <p className="text-sm text-text-secondary mt-1">Your car's AI co-pilot</p>
          </div>
          
          <nav className="p-4 space-y-2">
            {navigation.map((item) => (
              <NavItem key={item.id} item={item} />
            ))}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <User size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.email}</p>
                <p className="text-xs text-text-secondary capitalize">{user.subscriptionTier}</p>
              </div>
            </div>
            {vehicle && (
              <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-text-secondary">Current Vehicle</p>
                <p className="text-sm font-medium">{vehicle.year} {vehicle.make} {vehicle.model}</p>
                <p className="text-xs text-text-secondary">{vehicle.mileage.toLocaleString()} miles</p>
              </div>
            )}
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 lg:ml-0">
          <main className="min-h-screen">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}