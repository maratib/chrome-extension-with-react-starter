import { useState } from 'react'
import { Checkbox } from '../components/Checkbox'

export function SettingsPanel({ onDone }: { onDone: () => void }) {
  const [featureEnabled, setFeatureEnabled] = useState(false)

  return (
    <section
      aria-label="Settings"
      className="flex flex-col items-center gap-6 px-4 py-6"
    >
      <h2 className="m-0 text-2xl font-medium text-[var(--text-h)]">Settings</h2>

      <Checkbox checked={featureEnabled} onChange={setFeatureEnabled}>
        Enable feature
      </Checkbox>

      <button type="button" onClick={onDone}>
        Done
      </button>
    </section>
  )
}
