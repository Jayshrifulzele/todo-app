import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  const startEditing = () => {
    setDraft(todo.text)
    setIsEditing(true)
  }

  const save = (e) => {
    e.preventDefault()
    if (!draft.trim()) return
    onEdit(todo.id, draft.trim())
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li>
        <form className="edit-form" onSubmit={save}>
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setIsEditing(false)}
            aria-label="Edit task"
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className={todo.completed ? 'completed' : ''}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span>{todo.text}</span>
      </label>
      <button onClick={startEditing}>Edit</button>
      <button className="delete" onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </li>
  )
}
