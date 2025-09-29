"use client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Home, User, Utensils, Dumbbell, TrendingUp, Bell, Settings, LogOut, X, Edit } from "lucide-react"

interface SideNavigationProps {
  isOpen: boolean
  onClose: () => void
  currentScreen: string
  onNavigate: (screen: string) => void
  userProfile: any
}

export function SideNavigation({ isOpen, onClose, currentScreen, onNavigate, userProfile }: SideNavigationProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home, description: "BMI, Today's Overview" },
    { id: "profile-setup", label: "Profile Setup", icon: User, description: "Personal Info, Goals, Preferences" },
    { id: "diet-plan", label: "Diet Plan", icon: Utensils, description: "Meals, Nutrition Preferences" },
    { id: "workout-plan", label: "Workout Plan", icon: Dumbbell, description: "Daily Routines, Equipment Toggle" },
    { id: "progress", label: "Progress Tracker", icon: TrendingUp, description: "Graphs, Streaks, Stats" },
    { id: "reminders", label: "Reminders", icon: Bell, description: "Manage Meal & Workout Notifications" },
    { id: "settings", label: "Settings", icon: Settings, description: "Edit profile, app settings" },
  ]

  const handleNavigate = (screen: string) => {
    onNavigate(screen)
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-80 bg-white dark:bg-gray-800 shadow-xl z-50 transform transition-transform duration-300 ease-in-out">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold">FitTracker</h2>
              <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20">
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* User Profile Section */}
            <div className="flex items-center space-x-3">
              <Avatar className="w-12 h-12">
                <AvatarImage src="/placeholder.svg?height=48&width=48" />
                <AvatarFallback>{userProfile.name ? userProfile.name.charAt(0).toUpperCase() : "U"}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold">{userProfile.name || "User"}</h3>
                <div className="flex items-center space-x-1">
                  <Badge variant="secondary" className="text-xs">
                    {userProfile.goal
                      ? userProfile.goal.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())
                      : "Set Goal"}
                  </Badge>
                </div>
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 p-0 h-auto mt-1">
                  <Edit className="w-3 h-3 mr-1" />
                  <span className="text-xs">Edit Profile</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto p-4">
            <nav className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = currentScreen === item.id

                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    className={`w-full justify-start h-auto p-3 ${
                      isActive ? "bg-blue-500 text-white shadow-md" : "hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                    onClick={() => handleNavigate(item.id)}
                  >
                    <div className="flex items-start space-x-3 w-full">
                      <Icon className={`w-5 h-5 mt-0.5 ${isActive ? "text-white" : "text-gray-600"}`} />
                      <div className="text-left flex-1">
                        <div className={`font-medium ${isActive ? "text-white" : "text-gray-900 dark:text-white"}`}>
                          {item.label}
                        </div>
                        <div className={`text-xs ${isActive ? "text-blue-100" : "text-gray-500"}`}>
                          {item.description}
                        </div>
                      </div>
                    </div>
                    {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-300 rounded-r"></div>}
                  </Button>
                )
              })}
            </nav>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={() => handleNavigate("onboarding")}
            >
              <LogOut className="w-5 h-5 mr-3" />
              Log Out
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
