import { useState } from 'react'
import { SettingsGearIcon } from './components/SettingsGearIcon'
import { HomePanel } from './panels/HomePanel'
import { SettingsPanel } from './panels/SettingsPanel'

type Panel = 'home' | 'settings'

export default function App() {
  const [panel, setPanel] = useState<Panel>('home')

  return (
    <>
      <header className='flex items-center justify-between gap-2'>
        <h1>AppName</h1>
        {panel === 'home' ? (
          <button type="button" onClick={() => setPanel('settings')} aria-label="Open settings">
            <SettingsGearIcon />
          </button>
        ) : null}
      </header>

      <main>
        {panel === 'home' ? (
          <HomePanel />
        ) : (
          <SettingsPanel onDone={() => setPanel('home')} />
        )}
      </main>
    </>
  )
}
