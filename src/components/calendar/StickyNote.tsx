'use client'

import { useState, useRef, useEffect } from 'react'
import { TaskItem } from './TaskItem'

interface Task {
  id: string
  title: string
  description?: string
  dueDate: string
  completedAt?: string
  createdAt: string
  updatedAt: string
}

interface StickyNoteProps {
  date: Date
  tasks: Task[]
  onClose: () => void
  onTasksChange: () => void
}

export function StickyNote({ date, tasks, onClose, onTasksChange }: StickyNoteProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDescription, setNewTaskDescription] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)


  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus()
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newTaskTitle.trim()) return

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newTaskTitle.trim(),
          description: newTaskDescription.trim() || undefined,
          dueDate: date.toISOString(),
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create task')
      }

      // clear form
      setNewTaskTitle('')
      setNewTaskDescription('')
      
      onTasksChange()
    } catch (error) {
      console.error('Error creating task:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdateTask = async (id: string, completedAt: string | null) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completedAt }),
      })

      if (!response.ok) {
        throw new Error('Failed to update task')
      }

      onTasksChange()
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  const handleDeleteTask = async (id: string) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete task')
      }

      onTasksChange()
    } catch (error) {
      console.error('Error deleting task:', error)
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completedAt && !b.completedAt) return 1
    if (!a.completedAt && b.completedAt) return -1
    return 0
  })

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-neutral-800 text-neutral-900 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <h2 className="text-lg font-semibold text-zinc-200">
            {formatDate(date)}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-neutral-200 rounded transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="grey" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* content */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* tasklist */}
          <div className="space-y-2 mb-6">
            {sortedTasks.length === 0 ? (
              <p className="text-neutral-500 text-center py-8">
                No tasks for this day. Add one below!
              </p>
            ) : (
              sortedTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onUpdate={handleUpdateTask}
                  onDelete={handleDeleteTask}
                />
              ))
            )}
          </div>

          {/* new task form */}
          <form onSubmit={handleSubmit} className="pt-4">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Task title..."
              className="w-full px-3 py-2 bg-zinc-300 border rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-400 mb-3"
              disabled={isSubmitting}
            />
            
            <textarea
              ref={textareaRef}
              value={newTaskDescription}
              onChange={(e) => setNewTaskDescription(e.target.value)}
              placeholder="Add a description (optional)..."
              className="w-full px-3 py-2 bg-zinc-300 border rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-400 resize-none h-24 mb-3"
              disabled={isSubmitting}
            />
            
            <button
              type="submit"
              disabled={!newTaskTitle.trim() || isSubmitting}
              className="w-full py-2 bg-neutral-300 hover:bg-neutral-400 text-zinc-700 disabled:bg-neutral-200 disabled:text-zinc-700 rounded-md font-medium transition-colors"
            >
              {isSubmitting ? 'Adding...' : 'Add Task'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
