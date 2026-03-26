'use client'

import { useState } from 'react'
import { Calendar } from '@/components/calendar/Calendar'
import { useTasks } from '@/hooks/useTasks'

export default function Home() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const month = currentDate.getMonth() + 1 // JavaScript months are 0-indexed
  const year = currentDate.getFullYear()
  
  const { tasks, isLoading, error, mutate } = useTasks(month, year)

  if (error) {
    return (
      <div className="min-h-screen bg-neutral-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Error loading tasks</h2>
          <p className="text-neutral-400">Please try refreshing the page</p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-400">Loading calendar...</p>
        </div>
      </div>
    )
  }

  return (
    <Calendar 
      tasks={tasks} 
      onTasksChange={() => mutate()}
    />
  )
}
