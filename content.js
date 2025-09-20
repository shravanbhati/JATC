// Extension state
let extensionEnabled = true;
let audioElements = [];

// Initialize extension
init();

function init() {
    // Load extension state
    browser.storage.local.get(['extensionEnabled'], function(result) {
        if (result && result.hasOwnProperty('extensionEnabled')) {
            extensionEnabled = result.extensionEnabled;
        } else {
            extensionEnabled = true;
        }
        if (extensionEnabled) {
            scanForAudio();
        }
    });
}

// Listen for messages from popup
browser.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'toggleExtension') {
        extensionEnabled = request.enabled;
        browser.storage.local.set({extensionEnabled: extensionEnabled});
        if (extensionEnabled) {
            scanForAudio();
        } else {
            removeAllButtons();
        }
    } else if (request.action === 'enableExtension') {
        extensionEnabled = true;
        browser.storage.local.set({extensionEnabled: true});
        scanForAudio();
    } else if (request.action === 'disableExtension') {
        extensionEnabled = false;
        browser.storage.local.set({extensionEnabled: false});
        removeAllButtons();
    } else if (request.action === 'getAudioCount') {
        sendResponse({count: audioElements.length});
    }
});

function scanForAudio() {
    // Clear existing buttons
    removeAllButtons();
    audioElements = [];
    
    // Find all search results
    const searchResults = document.querySelectorAll('.search-result');
    
    searchResults.forEach((result, index) => {
        const audioLink = result.querySelector('a[href*=".mp3"], a[href*=".wav"], a[href*=".m4a"], a[href*="/audio/"]');
        
        if (audioLink) {
            const japText = result.querySelector('.jap');
            const engText = result.querySelector('.eng');
            
            if (japText || engText) {
                audioElements.push({
                    element: result,
                    audioUrl: audioLink.href,
                    japText: japText ? japText.textContent.trim() : '',
                    engText: engText ? engText.textContent.trim() : ''
                });
                
                addCopyButtons(result, audioLink.href, 
                    japText ? japText.textContent.trim() : '',
                    engText ? engText.textContent.trim() : ''
                );
            }
        }
    });
    
    // Also scan for any other audio elements
    const allAudioLinks = document.querySelectorAll('a[href*=".mp3"], a[href*=".wav"], a[href*=".m4a"], audio source, audio');
    
    allAudioLinks.forEach(link => {
        // Skip if already processed
        if (audioElements.some(ae => ae.audioUrl === link.href)) return;
        
        const parent = link.closest('.search-result');
        if (!parent) {
            // Try to find Japanese/English text near the audio link
            const nearbyText = findNearbyText(link);
            if (nearbyText.jap || nearbyText.eng) {
                audioElements.push({
                    element: link.parentElement,
                    audioUrl: link.href || link.src,
                    japText: nearbyText.jap,
                    engText: nearbyText.eng
                });
                
                addCopyButtons(link.parentElement, 
                    link.href || link.src,
                    nearbyText.jap,
                    nearbyText.eng
                );
            }
        }
    });
}

function findNearbyText(element) {
    const parent = element.parentElement;
    let jap = '';
    let eng = '';
    
    // Look for Japanese characters (hiragana, katakana, kanji)
    const japaneseRegex = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/;
    
    // Search in siblings and parent text
    const textNodes = [];
    const walker = document.createTreeWalker(
        parent,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );
    
    let node;
    while (node = walker.nextNode()) {
        const text = node.textContent.trim();
        if (text && text.length > 1) {
            if (japaneseRegex.test(text) && !jap) {
                jap = text;
            } else if (!japaneseRegex.test(text) && !eng && text.length > 2) {
                eng = text;
            }
        }
    }
    
    return { jap, eng };
}

function addCopyButtons(container, audioUrl, japText, engText) {
    // Create button container
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'audio-text-copier-buttons';
    
    // Audio URL copy button
    if (audioUrl) {
        const audioBtn = createCopyButton('🎵', 'Copy Audio URL', () => {
            copyToClipboard(audioUrl, 'Audio URL copied!');
        });
        buttonContainer.appendChild(audioBtn);
    }
    
    // Japanese text copy button
    if (japText) {
        const japBtn = createCopyButton('🇯🇵', 'Copy Japanese Text', () => {
            copyToClipboard(japText, 'Japanese text copied!');
        });
        buttonContainer.appendChild(japBtn);
    }
    
    // English text copy button
    if (engText) {
        const engBtn = createCopyButton('🇺🇸', 'Copy English Text', () => {
            copyToClipboard(engText, 'English text copied!');
        });
        buttonContainer.appendChild(engBtn);
    }
    
    // Insert buttons
    container.appendChild(buttonContainer);
}

function createCopyButton(text, title, onClick) {
    const button = document.createElement('button');
    button.textContent = text;
    button.title = title;
    button.className = 'copy-btn';
    button.addEventListener('click', onClick);
    return button;
}

function copyToClipboard(text, successMessage) {
    // Try modern clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification(successMessage);
        }).catch(() => {
            // Fallback to execCommand
            fallbackCopy(text, successMessage);
        });
    } else {
        fallbackCopy(text, successMessage);
    }
}

function fallbackCopy(text, successMessage) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showNotification(successMessage);
    } catch (err) {
        showNotification('Copy failed - please copy manually');
    }
    
    document.body.removeChild(textarea);
}

function showNotification(message) {
    // Remove existing notifications
    const existing = document.querySelectorAll('.copy-notification');
    existing.forEach(el => el.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Auto remove after 2 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 2000);
}

function removeAllButtons() {
    const buttons = document.querySelectorAll('.audio-text-copier-buttons');
    buttons.forEach(button => button.remove());
    
    const notifications = document.querySelectorAll('.copy-notification');
    notifications.forEach(notification => notification.remove());
}

// Watch for dynamic content changes
const observer = new MutationObserver(function(mutations) {
    if (!extensionEnabled) return;
    
    let shouldScan = false;
    mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) {
                if (node.classList && node.classList.contains('search-result') ||
                    node.querySelector && (node.querySelector('.search-result') || node.querySelector('[href*=".mp3"]'))) {
                    shouldScan = true;
                }
            }
        });
    });
    
    if (shouldScan) {
        setTimeout(scanForAudio, 100);
    }
});

// Start observing
observer.observe(document.body, {
    childList: true,
    subtree: true
});

// Rescan when page loads completely
window.addEventListener('load', () => {
    if (extensionEnabled) {
        setTimeout(scanForAudio, 500);
    }
});