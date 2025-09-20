document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('extensionToggle');
    const status = document.getElementById('status');
    const countNumber = document.getElementById('countNumber');
    
    // Load saved state
    browser.storage.sync.get(['extensionEnabled'], function(result) {
        const isEnabled = result.extensionEnabled !== false; // Default to true
        updateUI(isEnabled);
    });
    
    // Toggle click handler
    toggle.addEventListener('click', function() {
        const isCurrentlyActive = toggle.classList.contains('active');
        const newState = !isCurrentlyActive;
        
        browser.storage.sync.set({
            extensionEnabled: newState
        }, function() {
            updateUI(newState);
            // Notify content script of state change
            browser.tabs.query({active: true, currentWindow: true}, function(tabs) {
                browser.tabs.sendMessage(tabs[0].id, {
                    action: 'toggleExtension',
                    enabled: newState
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
    browser.tabs.query({active: true, currentWindow: true}, function(tabs) {
        browser.tabs.sendMessage(tabs[0].id, {
            action: 'getAudioCount'
        }, function(response) {
            if (response && typeof response.count === 'number') {
                countNumber.textContent = response.count;
            }
        });
    });
});