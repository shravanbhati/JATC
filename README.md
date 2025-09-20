# Japanese Audio & Text Copier - Firefox Extension

A Firefox extension designed for Japanese language learners to easily copy audio URLs and text from language learning websites.

## Features

- 🎵 **Copy Audio URLs**: One-click copy of MP3/audio file URLs
- 🇯🇵 **Copy Japanese Text**: Extract and copy Japanese text from sentences
- 🇺🇸 **Copy English Text**: Extract and copy English translations
- 🌙 **Dark Theme**: Clean, dark UI that's easy on the eyes
- ⚡ **Toggle On/Off**: Enable/disable the extension as needed
- 📱 **Responsive**: Works on both desktop and mobile Firefox

## Installation

### Method 1: Load Unpacked Extension (Development)

1. **Create Extension Folder**:
   ```
   japanese-audio-copier/
   ├── manifest.json
   ├── popup.html
   ├── popup.js
   ├── content.js
   ├── content.css
   ├── background.js
   └── icons/ (optional)
       ├── icon-16.png
       ├── icon-32.png
       ├── icon-48.png
       └── icon-128.png
   ```

2. **Save All Files**: Copy each code file into the appropriate location

3. **Load in Firefox**:
   - Open Firefox
   - Type `about:debugging` in the address bar
   - Click "This Firefox" in the left sidebar
   - Click "Load Temporary Add-on"
   - Navigate to your extension folder and select `manifest.json`

### Method 2: Create Icons (Optional)

Create simple PNG icons in the `icons/` folder:
- `icon-16.png` (16x16 pixels)
- `icon-32.png` (32x32 pixels)  
- `icon-48.png` (48x48 pixels)
- `icon-128.png` (128x128 pixels)

You can use any image editor or generate simple icons with text "🎵" or "JAC".

## How to Use

1. **Enable Extension**: Click the extension icon and toggle it ON
2. **Visit a Language Learning Site**: Navigate to a page with Japanese audio content
3. **Copy Content**: Use the three buttons that appear:
   - 🎵 Copy audio URL
   - 🇯🇵 Copy Japanese text  
   - 🇺🇸 Copy English text
4. **Get Notifications**: Success messages appear when content is copied

## Supported Websites

The extension works on any website that contains:
- Audio files (.mp3, .wav, .m4a)
- Japanese text (hiragana, katakana, kanji)
- English translations

It's specifically optimized for the HTML structure you provided, but will work on other language learning sites too.

## Technical Details

- **Permissions**: 
  - `activeTab`: Access current tab content
  - `storage`: Save extension settings
  - `clipboardWrite`: Copy text to clipboard
  
- **Content Detection**:
  - Automatically detects `.search-result` containers
  - Finds audio links by file extension and URL patterns
  - Uses regex to identify Japanese characters
  - Monitors for dynamic content changes

- **Modern APIs**: 
  - Uses Clipboard API when available
  - Falls back to `execCommand` for compatibility
  - Supports both Firefox WebExtensions and Chrome Extension APIs

## Customization

You can modify the extension by editing:

- **Appearance**: Update `content.css` for styling
- **Detection**: Modify `content.js` selectors for different websites  
- **Popup**: Customize `popup.html` and `popup.js` for different UI
- **Permissions**: Add new capabilities in `manifest.json`

## Troubleshooting

**Extension not working?**
- Make sure it's enabled in the popup
- Reload the webpage after enabling
- Check browser console for errors

**No buttons appearing?**
- The page might not have the expected HTML structure
- Try refreshing the page
- Check if audio files are present

**Copy not working?**
- Grant clipboard permissions when prompted
- Try right-click → copy as fallback

## Browser Compatibility

- ✅ Firefox 57+ (Recommended)
- ✅ Chrome/Chromium (with minor manifest changes)
- ✅ Edge (Chromium-based)

## Privacy

This extension:
- ✅ Works entirely locally
- ✅ No data sent to external servers
- ✅ Only accesses current tab when enabled
- ✅ Minimal permissions required

## Development

To modify or extend this extension:

1. Edit the source files
2. Reload the extension in `about:debugging`
3. Test on your target websites
4. Submit to Firefox Add-ons if desired

## License

This extension is provided as-is for educational and personal use.