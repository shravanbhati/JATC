// Polyfill for browser compatibility
const browserAPI = window.browser || window.chrome;

document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('extensionToggle');
    const status = document.getElementById('status');
    const countNumber = document.getElementById('countNumber');
    
    // Load saved state
    browserAPI.storage.local.get(['extensionEnabled'], function(result) {
        const isEnabled = result.extensionEnabled !== false; // Default to true
        updateUI(isEnabled);
    });
    
    // Toggle click handler
    toggle.addEventListener('click', function() {
        const isCurrentlyActive = toggle.classList.contains('active');
        const newState = !isCurrentlyActive;

        browserAPI.storage.local.set({
            extensionEnabled: newState
        }, function() {
            updateUI(newState);
            // Notify background script of state change
            browserAPI.runtime.sendMessage({
                action: 'toggleExtension',
                enabled: newState
            });
            // Send message directly to content script of active tab
            browserAPI.tabs.query({active: true, currentWindow: true}, function(tabs) {
                browserAPI.tabs.sendMessage(tabs[0].id, {
                    action: 'toggleExtension',
                    enabled: newState
                }, function(response) {
                    if (browserAPI.runtime.lastError) {
                        // Ignore errors for tabs without content script
                    }
                });
            });
        });
    });
    
    function updateUI(enabled) {
        if (enabled) {
            toggle.classList.add('active');
            status.textContent = 'Extension is enabled';
            status.className = 'status enabled';
        } else {
            toggle.classList.remove('active');
            status.textContent = 'Extension is disabled';
            status.className = 'status disabled';
        }
    }
    
    // Get audio count from current page
    browserAPI.tabs.query({active: true, currentWindow: true}, function(tabs) {
        browserAPI.tabs.sendMessage(tabs[0].id, {
            action: 'getAudioCount'
        }, function(response) {
            if (response && typeof response.count === 'number') {
                countNumber.textContent = response.count;
            }
        });
    });
});