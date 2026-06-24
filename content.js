let isExtensionEnabled = true;
let hasFocused = false;

chrome.storage.local.get(['isEnabled'], (result) => {
    if (result.isEnabled === false) {
        isExtensionEnabled = false;
    }
});

const blockEvent = (event) => {
    if (!isExtensionEnabled) return; 

    event.stopImmediatePropagation();
    event.stopPropagation();
};

const blockFocusEvent = (event) => {
    if (!isExtensionEnabled) return;
    
    if (!hasFocused) {
        hasFocused = true;
        return;
    }

    event.stopImmediatePropagation();
    event.stopPropagation();
};

window.addEventListener('blur', blockEvent, true);
window.addEventListener('focus', blockFocusEvent, true);
window.addEventListener('visibilitychange', blockEvent, true);
window.addEventListener('mouseleave', blockEvent, true);
window.addEventListener('pagehide', blockEvent, true);

Object.defineProperty(document, 'visibilityState', {
    get: () => 'visible'
});

Object.defineProperty(document, 'hidden', {
    get: () => false
});

document.hasFocus = () => true;