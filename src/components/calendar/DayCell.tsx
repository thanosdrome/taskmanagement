interface Task {
  id: string
  title: string
  description?: string
  dueDate: string
  completedAt?: string
  createdAt: string
  updatedAt: string
}

interface DayCellProps {
  day: number
  tasks: Task[]
  isToday: boolean
  isSelected: boolean
  onClick: () => void
}

export function DayCell({ day, tasks, isToday, isSelected, onClick }: DayCellProps) {
  const incompleteTasks = tasks.filter(task => !task.completedAt)
  const completedTasks = tasks.filter(task => task.completedAt)
  const orderedTasks = [...incompleteTasks, ...completedTasks]
  const maxLabels = 3
  const visibleTasks = orderedTasks.slice(0, maxLabels)
  const remainingCount = orderedTasks.length - visibleTasks.length

  return (
    <button
      onClick={onClick}
      className={`
        relative h-full w-full border p-2 transition-all hover:bg-neutral-800 overflow-hidden
        ${isToday ? 'border-blue-500' : 'border-neutral-800'}
        ${isSelected ? 'bg-neutral-800' : 'bg-neutral-900'}
      `}
    >
      {/* day number */}
      <div className={`
        text-sm font-medium mb-1
        ${isToday ? 'text-blue-400' : 'text-white'}
      `}>
        {day}
      </div>

      {/* task labels */}
      <div className="flex flex-col gap-1 min-h-0">
        {visibleTasks.map(task => {
          const isCompleted = Boolean(task.completedAt)
          return (
            <span
              key={task.id}
              title={task.title}
              className={`
                inline-flex items-center rounded px-1.5 py-0.5 text-[10px] leading-4 font-medium truncate border
                ${isCompleted ? 'bg-zinc-500/15 text-zinc-200 border-zinc-500/20' : 'bg-zinc-500/15 text-zinc-200 border-zinc-500/20'}
              `}
            >
              {task.title}
            </span>
          )
        })}
        {remainingCount > 0 && (
          <span className="text-[10px] leading-4 text-neutral-400">+{remainingCount} more</span>
        )}
      </div>
    </button>
  )
}
