// Polyfill for browser compatibility
const browserAPI = window.browser || window.chrome;

// Initialize extension on install
browserAPI.runtime.onInstalled.addListener(function(details) {
    if (details.reason === 'install') {
        // Set default enabled state
        browserAPI.storage.local.set({
            extensionEnabled: true
        });
        
        // Show welcome message
        console.log('Japanese Audio & Text Copier Extension installed!');
    }
});

// Handle browser action clicks (if needed)
browserAPI.browserAction.onClicked.addListener(function(tab) {
    // This will open the popup, no additional action needed
});

// Listen for tab updates to refresh content script if needed
browserAPI.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {
    if (changeInfo.status === 'complete') {
        browserAPI.storage.local.get(['extensionEnabled'], function(result) {
            const isEnabled = result.extensionEnabled !== false; // Default to true
            const action = isEnabled ? 'enableExtension' : 'disableExtension';
            browserAPI.tabs.sendMessage(tabId, { action: action }, function(response) {
                if (browserAPI.runtime.lastError) {
                    // Ignore errors for tabs that don't have content script
                }
            });
        });
    }
});

// Listen for messages from the popup to update the extension state
browserAPI.runtime.onMessage.addListener(function(message, sender, sendResponse) {
    if (message.action === 'toggleExtension') {
        browserAPI.storage.local.set({ extensionEnabled: message.enabled }, function() {
            console.log('Extension state updated:', message.enabled);
        });
    }
});

// Handle context menu (optional feature for future)
browserAPI.contextMenus.onClicked.addListener(function(info, tab) {
    // Future: Add context menu options
});

// Clean up on extension disable/uninstall
browserAPI.management.onDisabled.addListener(function(info) {
    if (info.id === browserAPI.runtime.id) {
        // Clean up storage if needed
        console.log('Extension disabled');
    }
});

// Handle extension updates
browserAPI.runtime.onStartup.addListener(function() {
    // Extension startup logic
    console.log('Japanese Audio & Text Copier Extension started');
});