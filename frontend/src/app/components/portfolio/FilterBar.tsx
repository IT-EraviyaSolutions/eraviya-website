const filterOptions = [
  { id: "all", label: "All Projects" },
  { id: "insurance", label: "Insurance" },
  { id: "solar", label: "Solar Energy" },
  { id: "healthcare", label: "Healthcare" },
  { id: "medical", label: "Medical Services" },
  { id: "defense", label: "Tactical Defense" },
]

interface FilterBarProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
}

export function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  return (
    <section
      style={{
        background: "rgba(255, 255, 255, 0.60)",
        padding: "40px 7% 0",
      }}
    >
      <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-center gap-2">
        {filterOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => onFilterChange(option.id)}
            style={{
              background:
                activeFilter === option.id
                  ? "linear-gradient(135deg, #0099D9, #1B2A6B)"
                  : "#F5F8FF",
              border: activeFilter === option.id ? "none" : "1px solid #E2E8F5",
              color: activeFilter === option.id ? "white" : "#6B7A99",
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              padding: "8px 20px",
              borderRadius: "50px",
              cursor: "pointer",
              transition: "all 200ms ease",
              boxShadow: activeFilter === option.id ? "0 4px 16px rgba(0, 153, 217, 0.30)" : "none",
            }}
            onMouseEnter={(e) => {
              if (activeFilter !== option.id) {
                e.currentTarget.style.background = "rgba(0, 153, 217, 0.08)"
                e.currentTarget.style.borderColor = "#0099D9"
                e.currentTarget.style.color = "#0099D9"
              }
            }}
            onMouseLeave={(e) => {
              if (activeFilter !== option.id) {
                e.currentTarget.style.background = "#F5F8FF"
                e.currentTarget.style.borderColor = "#E2E8F5"
                e.currentTarget.style.color = "#6B7A99"
              }
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </section>
  )
}
