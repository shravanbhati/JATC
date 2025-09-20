// Background script for Japanese Audio & Text Copier Extension

// Initialize extension on install
browser.runtime.onInstalled.addListener(function(details) {
    if (details.reason === 'install') {
        // Set default enabled state
        browser.storage.sync.set({
            extensionEnabled: true
        });
        
        // Show welcome message
        console.log('Japanese Audio & Text Copier Extension installed!');
    }
});

// Handle browser action clicks (if needed)
browser.browserAction.onClicked.addListener(function(tab) {
    // This will open the popup, no additional action needed
});

// Listen for tab updates to refresh content script if needed
browser.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {
    if (changeInfo.status === 'complete') {
        // Check if extension is enabled
        browser.storage.sync.get(['extensionEnabled'], function(result) {
            if (result.extensionEnabled !== false) {
                // Send message to content script to rescan
                browser.tabs.sendMessage(tabId, {
                    action: 'rescan'
                }, function(response) {
                    // Handle response if needed
                    if (browser.runtime.lastError) {
                        // Ignore errors for tabs that don't have content script
                    }
                });
            }
        });
    }
});

// Handle context menu (optional feature for future)
browser.contextMenus.onClicked.addListener(function(info, tab) {
    // Future: Add context menu options
});

// Clean up on extension disable/uninstall
browser.management.onDisabled.addListener(function(info) {
    if (info.id === browser.runtime.id) {
        // Clean up storage if needed
        console.log('Extension disabled');
    }
});

// Handle extension updates
browser.runtime.onStartup.addListener(function() {
    // Extension startup logic
    console.log('Japanese Audio & Text Copier Extension started');
});