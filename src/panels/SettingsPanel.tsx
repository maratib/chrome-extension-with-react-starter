import { useCallback, useEffect, useId, useState } from 'react'

const STORAGE_KEY = 'miday-up-settings'

type SettingsState = {
  desktopNotifications: boolean
  openLinksInNewTab: boolean
}

const defaultSettings: SettingsState = {
  desktopNotifications: false,
  openLinksInNewTab: true,
}

function loadSettings(): SettingsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultSettings
    const parsed = JSON.parse(raw) as Partial<SettingsState>
    return { ...defaultSettings, ...parsed }
  } catch {
    return defaultSettings
  }
}

function saveSettings(next: SettingsState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
}

function SettingRow({
  label,
  description,
  checked,
  onChange,
  inputId,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (next: boolean) => void
  inputId: string
}) {
  const titleId = `${inputId}-title`
  const descId = `${inputId}-desc`

  return (
    <div className="flex flex-col gap-1 border-b border-[var(--border)] py-4 text-left last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p id={titleId} className="font-medium text-[var(--text-h)]">
            {label}
          </p>
          <p id={descId} className="mt-1 text-sm text-[var(--text)]">
            {description}
          </p>
        </div>
        <label className="relative inline-flex shrink-0 cursor-pointer">
          <input
            id={inputId}
            type="checkbox"
            role="switch"
            className="peer sr-only"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-labelledby={titleId}
            aria-describedby={descId}
          />
          <span
            className="relative block h-7 w-12 rounded-full border-2 border-[var(--border)] bg-[var(--code-bg)] transition-colors peer-checked:border-[var(--accent-border)] peer-checked:bg-[var(--accent-bg)] peer-checked:[&_.settings-toggle-knob]:translate-x-5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent)]"
            aria-hidden
          >
            <span className="settings-toggle-knob absolute top-0.5 left-0.5 block h-5 w-5 rounded-full bg-[var(--text-h)] transition-transform" />
          </span>
        </label>
      </div>
    </div>
  )
}

export function SettingsPanel({ onDone }: { onDone: () => void }) {
  const baseId = useId()
  const [settings, setSettings] = useState<SettingsState>(loadSettings)

  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  const setFlag = useCallback(
    (key: keyof SettingsState) => (value: boolean) => {
      setSettings((s) => ({ ...s, [key]: value }))
    },
    [],
  )

  return (
    <section
      className="flex flex-1 flex-col px-5 py-6 text-center sm:px-8"
      aria-labelledby={`${baseId}-heading`}
    >
      <h1 id={`${baseId}-heading`} className="mb-2 text-3xl sm:text-4xl">
        Settings
      </h1>
      <p className="mb-6 text-[var(--text)]">
        Preferences are saved in this browser.
      </p>
      <div className="mx-auto w-full max-w-md rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 shadow-[var(--shadow)]">
        <SettingRow
          inputId={`${baseId}-notify`}
          label="Desktop notifications"
          description="Show alerts when the extension has something important to share."
          checked={settings.desktopNotifications}
          onChange={setFlag('desktopNotifications')}
        />
        <SettingRow
          inputId={`${baseId}-links`}
          label="Open links in a new tab"
          description="When off, links may open in the current tab where supported."
          checked={settings.openLinksInNewTab}
          onChange={setFlag('openLinksInNewTab')}
        />
      </div>

      <button
        type="button"
        onClick={onDone}
        className="mx-auto mt-8 w-full max-w-md rounded-lg border-2 border-transparent bg-[var(--accent-bg)] px-4 py-3 text-base font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent-border)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        Done
      </button>
    </section>
  )
}
