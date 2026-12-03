import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AVAILABLE_SKILLS } from '@/types'
import { Badge } from '@/components/ui/Badge'

interface SkillsPickerProps {
  value: string[]
  onChange: (skills: string[]) => void
}

/** Skill selection from the ready list plus the ability to add your own skill. */
export function SkillsPicker({ value, onChange }: SkillsPickerProps) {
  const [draft, setDraft] = useState('')
  const [custom, setCustom] = useState<string[]>([])

  // Skills of an edited vacancy that are not in the ready list are shown too.
  const extra = [...custom, ...value].filter((s, i, a) => !AVAILABLE_SKILLS.includes(s) && a.indexOf(s) === i)
  const all = [...AVAILABLE_SKILLS, ...extra]

  const toggle = (skill: string) => onChange(value.includes(skill) ? value.filter((s) => s !== skill) : [...value, skill])

  const add = () => {
    const name = draft.trim()
    if (!name) return
    const existing = all.find((s) => s.toLowerCase() === name.toLowerCase())
    if (existing) {
      if (!value.includes(existing)) onChange([...value, existing])
    } else {
      setCustom((prev) => [...prev, name])
      onChange([...value, name])
    }
    setDraft('')
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1">
        {all.map((skill) => (
          <button key={skill} type="button" onClick={() => toggle(skill)} className="transition-transform hover:scale-105">
            <Badge variant={value.includes(skill) ? 'cyan' : 'default'}>{skill}</Badge>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input
          value={draft}
          maxLength={40}
          placeholder="Свій скіл"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              add()
            }
          }}
          className="w-40 px-3 py-1.5 text-sm rounded-xl bg-background/50 border border-border text-text focus:outline-none focus:border-primary/50 transition-colors"
        />
        <button
          type="button"
          onClick={add}
          disabled={!draft.trim()}
          aria-label="Додати скіл"
          className="p-1.5 rounded-xl border border-border text-muted hover:text-primary hover:border-primary/50 disabled:opacity-40 transition-colors"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  )
}
