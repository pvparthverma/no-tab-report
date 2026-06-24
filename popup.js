document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('toggleSwitch')

    chrome.storage.local.get(['isEnabled'], (result) => {
        toggle.checked = result.isEnabled !== false
    })

    toggle.addEventListener('change', () => {
        const isEnabled = toggle.checked
        chrome.storage.local.set({isEnabled: isEnabled}, () => {
            console.log('Status: ', isEnabled)
        })
    })
})
