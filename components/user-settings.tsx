"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { User, Target, Settings, Bell, Moon, Sun, LogOut, Edit, ChevronRight } from "lucide-react"

interface UserSettingsProps {
  onNavigate: (screen: string) => void
  userProfile: any
}

export function UserSettings({ onNavigate, userProfile }: UserSettingsProps) {
  const settingsItems = [
    {
      icon: User,
      title: "Edit Personal Info",
      description: "Update your basic information",
      action: () => onNavigate("profile-setup"),
    },
    {
      icon: Target,
      title: "Change Fitness Goals",
      description: "Modify your fitness objectives",
      action: () => onNavigate("profile-setup"),
    },
    {
      icon: Settings,
      title: "Update Preferences",
      description: "Diet and workout preferences",
      action: () => onNavigate("diet-plan"),
    },
    {
      icon: Bell,
      title: "Manage Notifications",
      description: "Reminder and alert settings",
      action: () => onNavigate("reminders"),
    },
  ]

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-600 dark:text-gray-300">Manage your account and preferences</p>
        </div>

        {/* Profile Section */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src="/placeholder.svg?height=80&width=80" />
                <AvatarFallback className="text-2xl">
                  {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : "U"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold">{userProfile.name || "User"}</h2>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge variant="secondary">
                    {userProfile.goal
                      ? userProfile.goal.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())
                      : "Set Goal"}
                  </Badge>
                  <Badge variant="outline">
                    {userProfile.workoutPreference
                      ? userProfile.workoutPreference.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())
                      : "Preference"}
                  </Badge>
                </div>
                <Button variant="ghost" size="sm" className="mt-2 p-0 h-auto">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit Profile
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Items */}
        <div className="space-y-3">
          {settingsItems.map((item, index) => {
            const Icon = item.icon
            return (
              <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between" onClick={item.action}>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Theme Toggle */}
        <Card className="mt-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Moon className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-medium">Dark Mode</h3>
                  <p className="text-sm text-gray-600">Toggle app theme</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Sun className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <Card className="mt-6 border-red-200">
          <CardContent className="p-4">
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={() => onNavigate("onboarding")}
            >
              <LogOut className="w-5 h-5 mr-3" />
              Log Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
