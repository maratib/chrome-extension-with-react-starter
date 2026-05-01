import { useId, type ReactNode } from 'react'

export type CheckboxProps = {
  id?: string
  checked: boolean
  onChange: (checked: boolean) => void
  children: ReactNode
}

export function Checkbox({ id: idProp, checked, onChange, children }: CheckboxProps) {
  const uid = useId()
  const id = idProp ?? uid

  return (
    <label
      htmlFor={id}
      className="inline-flex cursor-pointer items-center gap-3 select-none"
    >
      <input
        id={id}
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        className="flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-[var(--border)] bg-[var(--bg)] shadow-sm transition-colors peer-checked:border-[var(--accent)] peer-checked:bg-[var(--accent)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[var(--bg)] peer-checked:[&_svg]:opacity-100"
        aria-hidden
      >
        <svg
          viewBox="0 0 12 12"
          className="size-3 opacity-0 transition-opacity"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M2 6l3 3 5-6"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-[var(--text-h)]">{children}</span>
    </label>
  )
}
