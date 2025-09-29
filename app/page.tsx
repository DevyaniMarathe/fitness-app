"use client"

import { useState } from "react"
import { AuthProvider, useAuth } from "@/contexts/auth-context"
import { AuthScreen } from "@/components/auth/auth-screen"
import { OnboardingScreen } from "@/components/onboarding-screen"
import { ProfileSetup } from "@/components/profile-setup"
import { BMIDashboard } from "@/components/bmi-dashboard"
import { DietPlan } from "@/components/diet-plan"
import { WorkoutPlan } from "@/components/workout-plan"
import { ProgressTracker } from "@/components/progress-tracker"
import { RemindersSettings } from "@/components/reminders-settings"
import { UserSettings } from "@/components/user-settings"
import { SideNavigation } from "@/components/side-navigation"
import { Loader2 } from "lucide-react"

function AppContent() {
  const { user, userProfile, loading } = useAuth()
  const [currentScreen, setCurrentScreen] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-500" />
          <p className="text-gray-600">Loading your fitness journey...</p>
        </div>
      </div>
    )
  }

  // Show auth screen if not logged in
  if (!user) {
    return <AuthScreen onSuccess={() => setCurrentScreen("dashboard")} />
  }

  // Show profile setup if user hasn't completed profile
  if (!userProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
        <ProfileSetup onNavigate={setCurrentScreen} userProfile={userProfile || {}} setUserProfile={() => {}} />
      </div>
    )
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "onboarding":
        return <OnboardingScreen onNavigate={setCurrentScreen} />
      case "profile-setup":
        return <ProfileSetup onNavigate={setCurrentScreen} userProfile={userProfile} setUserProfile={() => {}} />
      case "dashboard":
        return <BMIDashboard onNavigate={setCurrentScreen} userProfile={userProfile} />
      case "diet-plan":
        return <DietPlan onNavigate={setCurrentScreen} />
      case "workout-plan":
        return <WorkoutPlan onNavigate={setCurrentScreen} userProfile={userProfile} />
      case "progress":
        return <ProgressTracker onNavigate={setCurrentScreen} />
      case "reminders":
        return <RemindersSettings onNavigate={setCurrentScreen} />
      case "settings":
        return <UserSettings onNavigate={setCurrentScreen} userProfile={userProfile} />
      default:
        return <BMIDashboard onNavigate={setCurrentScreen} userProfile={userProfile} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
      <SideNavigation
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        userProfile={userProfile}
      />

      <div className="relative">
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed top-4 left-4 z-40 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {renderScreen()}
      </div>
    </div>
  )
}

export default function FitnessApp() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
