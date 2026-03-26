import { useState } from 'react'

interface Task {
  id: string
  title: string
  description?: string
  dueDate: string
  completedAt?: string
  createdAt: string
  updatedAt: string
}

interface TaskItemProps {
  task: Task
  onUpdate: (id: string, completedAt: string | null) => void
  onDelete: (id: string) => void
}

export function TaskItem({ task, onUpdate, onDelete }: TaskItemProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleToggleComplete = () => {
    if (task.completedAt) {
      onUpdate(task.id, null)
    } else {
      onUpdate(task.id, new Date().toISOString())
    }
  }

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => {
      onDelete(task.id)
    }, 300)
  }

  return (
    <div className={`
      group p-3 border rounded-lg transition-all
      ${task.completedAt 
        ? 'border-neutral-700 bg-neutral-800/50' 
        : 'border-neutral-600 bg-neutral-800 hover:border-neutral-500'
      }
      ${isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}
    `}>
      <div className="flex items-start gap-3">
       
        <button
          onClick={handleToggleComplete}
          className={`
            mt-1 w-4 h-4 rounded border-2 transition-colors shrink-0
            ${task.completedAt 
              ? 'bg-green-500 border-green-500' 
              : 'border-neutral-500 hover:border-neutral-400'
            }
          `}
        >
          {task.completedAt && (
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </button>

        {/* content */}
        <div className="flex-1 min-w-0">
          <h3 className={`
            font-medium mb-1
            ${task.completedAt ? 'text-neutral-500 line-through' : 'text-white'}
          `}>
            {task.title}
          </h3>
          
          {task.description && (
            <p className={`
              text-sm whitespace-pre-wrap
              ${task.completedAt ? 'text-neutral-600' : 'text-neutral-400'}
            `}>
              {task.description}
            </p>
          )}
        </div>

        {/* delete */}
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-neutral-700 rounded"
        >
          <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
