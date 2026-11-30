const FILTERS = ['all', 'active', 'completed']

export default function TodoFilter({ filter, onChange }) {
  return (
    <div className="filters">
      {FILTERS.map((name) => (
        <button
          key={name}
          className={filter === name ? 'selected' : ''}
          aria-pressed={filter === name}
          onClick={() => onChange(name)}
        >
          {name}
        </button>
      ))}
    </div>
  )
}
