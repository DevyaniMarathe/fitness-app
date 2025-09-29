"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import type { User, Session } from "@supabase/supabase-js"
import { type UserProfile } from "@/lib/supabase"

// Mock user interface for demo purposes
interface MockUser {
  id: string
  email: string
  created_at: string
}

interface AuthContextType {
  user: MockUser | null
  session: any | null
  userProfile: UserProfile | null
  loading: boolean
  signUp: (email: string, password: string, userData: any) => Promise<any>
  signIn: (email: string, password: string) => Promise<any>
  signOut: () => Promise<void>
  updateProfile: (profileData: Partial<UserProfile>) => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null)
  const [session, setSession] = useState<any | null>(null)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session in localStorage (mock implementation)
    const storedUser = localStorage.getItem('mock-user')
    const storedProfile = localStorage.getItem('mock-profile')
    
    if (storedUser && storedProfile) {
      setUser(JSON.parse(storedUser))
      setUserProfile(JSON.parse(storedProfile))
      setSession({ user: JSON.parse(storedUser) })
    }
    
    setLoading(false)
  }, [])

  const signUp = async (email: string, password: string, userData: any) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Check if user already exists (mock validation)
      const existingUsers = JSON.parse(localStorage.getItem('mock-users') || '[]')
      if (existingUsers.find((u: any) => u.email === email)) {
        return { data: null, error: { message: 'User already exists' } }
      }
      
      // Create mock user
      const mockUser: MockUser = {
        id: `user_${Date.now()}`,
        email,
        created_at: new Date().toISOString()
      }
      
      // Create user profile
      const profileData: UserProfile = {
        id: `profile_${Date.now()}`,
        user_id: mockUser.id,
        email: mockUser.email,
        full_name: userData.name,
        age: Number.parseInt(userData.age),
        weight: Number.parseFloat(userData.weight),
        height: Number.parseFloat(userData.height),
        goal: userData.goal,
        workout_preference: userData.workoutPreference,
        focus_areas: userData.focusAreas,
        experience_level: 'beginner',
        available_time: 30,
        sessions_per_week: 3,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
      
      // Store in localStorage (mock database)
      existingUsers.push({ email, password, user: mockUser })
      localStorage.setItem('mock-users', JSON.stringify(existingUsers))
      localStorage.setItem('mock-user', JSON.stringify(mockUser))
      localStorage.setItem('mock-profile', JSON.stringify(profileData))
      
      setUser(mockUser)
      setUserProfile(profileData)
      setSession({ user: mockUser })
      
      return { data: { user: mockUser }, error: null }
    } catch (error) {
      return { data: null, error: { message: 'An unexpected error occurred' } }
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Check credentials (mock validation)
      const existingUsers = JSON.parse(localStorage.getItem('mock-users') || '[]')
      const foundUser = existingUsers.find((u: any) => u.email === email && u.password === password)
      
      if (!foundUser) {
        return { data: null, error: { message: 'Invalid email or password' } }
      }
      
      // Get stored profile
      const storedProfile = localStorage.getItem('mock-profile')
      const profile = storedProfile ? JSON.parse(storedProfile) : null
      
      setUser(foundUser.user)
      setUserProfile(profile)
      setSession({ user: foundUser.user })
      
      // Store current session
      localStorage.setItem('mock-user', JSON.stringify(foundUser.user))
      
      return { data: { user: foundUser.user }, error: null }
    } catch (error) {
      return { data: null, error: { message: 'An unexpected error occurred' } }
    }
  }

  const signOut = async () => {
    localStorage.removeItem('mock-user')
    localStorage.removeItem('mock-profile')
    setUser(null)
    setUserProfile(null)
    setSession(null)
  }

  const updateProfile = async (profileData: Partial<UserProfile>) => {
    if (!user || !userProfile) return

    const updatedProfile = { ...userProfile, ...profileData, updated_at: new Date().toISOString() }
    localStorage.setItem('mock-profile', JSON.stringify(updatedProfile))
    setUserProfile(updatedProfile)
  }

  const refreshProfile = async () => {
    if (user) {
      const storedProfile = localStorage.getItem('mock-profile')
      if (storedProfile) {
        setUserProfile(JSON.parse(storedProfile))
      }
    }
  }

  const value = {
    user,
    session,
    userProfile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    refreshProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
