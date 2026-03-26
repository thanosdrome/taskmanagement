'use client'

import { useState } from 'react'
import { DayCell } from './DayCell'
import { StickyNote } from './StickyNote'

interface Task {
  id: string
  title: string
  description?: string
  dueDate: string
  completedAt?: string
  createdAt: string
  updatedAt: string
}

interface CalendarProps {
  tasks: Task[]
  onTasksChange: () => void
}

export function Calendar({ tasks, onTasksChange }: CalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const getDaysInMonth = (date: Date): (Date | null)[] => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days: (Date | null)[] = []

  
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }

    while (days.length < 42) {
      days.push(null)
    }

    return days
  }

  const getTasksForDate = (date: Date): Task[] => {
    const dateStr = date.toISOString().split('T')[0]
    return tasks.filter(task => {
      const taskDate = new Date(task.dueDate).toISOString().split('T')[0]
      return taskDate === dateStr
    })
  }

  const navigateMonth = (direction: number) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev)
      newMonth.setMonth(prev.getMonth() + direction)
      return newMonth
    })
  }

  const days = getDaysInMonth(currentMonth)
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const today = new Date()

  return (
    <div className="h-screen w-screen bg-neutral-900 text-white overflow-hidden flex flex-col">
      {/* header */}
      <div className="shrink-0 p-6 border-b border-neutral-800">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold">
            {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* calendar grid */}
      <div className="flex-1 p-6 overflow-hidden">
        <div className="h-full max-w-8xl mx-auto flex flex-col min-h-0">
          {/* week day headers */}
          <div className="grid grid-cols-7 gap-0 mb-4 shrink-0">
            {weekDays.map(day => (
              <div key={day} className="text-center text-sm font-medium text-neutral-400">
                {day}
              </div>
            ))}
          </div>

          {/* days grid */}
          <div className="grid grid-cols-7 grid-rows-6 gap-0 flex-1 min-h-0">
            {days.map((date, index) => {
              if (!date) {
                return <div key={index} className="h-full" />
              }
              
              const day = date.getDate()
              const dateTasks = getTasksForDate(date)
              const isToday = date.toDateString() === today.toDateString()
              const isSelected = selectedDate?.toDateString() === date.toDateString()
              
              return (
                <DayCell
                  key={index}
                  day={day}
                  tasks={dateTasks}
                  isToday={isToday}
                  isSelected={isSelected}
                  onClick={() => setSelectedDate(date)}
                />
              )
            })}
          </div>
        </div>
      </div>

      {/* sticky note modal */}
      {selectedDate && (
        <StickyNote
          date={selectedDate}
          tasks={getTasksForDate(selectedDate)}
          onClose={() => setSelectedDate(null)}
          onTasksChange={onTasksChange}
        />
      )}
    </div>
  )
}
