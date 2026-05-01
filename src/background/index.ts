/// <reference types="chrome" />

console.log('background process loaded')

function appPageUrl() {
  return chrome.runtime.getURL('index.html')
}

async function focusOrOpenAppPage() {
  const url = appPageUrl()

  let tabs = await chrome.tabs.query({ url })
  if (tabs.length === 0) {
    tabs = (await chrome.tabs.query({})).filter((t) => t.url === url)
  }

  const tab = tabs[0]
  if (tab?.id !== undefined) {
    await chrome.tabs.update(tab.id, { active: true })
    if (tab.windowId !== undefined) {
      await chrome.windows.update(tab.windowId, { focused: true })
    }
    return
  }

  await chrome.tabs.create({ url })
}

chrome.action.onClicked.addListener(() => {
  void focusOrOpenAppPage()
})
