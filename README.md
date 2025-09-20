# JATC - Japanese Audio & Text Copier

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Description

A Firefox extension designed to enhance the user experience on language learning websites by adding copy buttons to audio elements, allowing easy copying of Japanese audio URLs, Japanese text, and English text.

## Purpose

This extension was especially created for [https://sentencesearch.neocities.org](https://sentencesearch.neocities.org) to facilitate copying audio and text content for language study.

## Features

- **Toggle Functionality**: Enable or disable the extension's features via the popup interface.
- **Automatic Button Addition**: Dynamically adds copy buttons to audio elements on supported websites.
- **Clipboard Operations**: Easily copy Japanese audio URLs, Japanese text, and English text to the clipboard with a single click.
- **User-Friendly Interface**: Simple popup for controlling the extension's behavior.

## Installation

### Option 1: Load as Temporary Add-on (Development)
1. Open Firefox and navigate to `about:debugging`.
2. Click on "This Firefox" in the left sidebar.
3. Click "Load Temporary Add-on".
4. Select the `manifest.json` file from your extension directory.
5. The extension will be loaded temporarily and available until Firefox is restarted.

### Option 2: Package for Distribution
1. Zip the extension files (including `manifest.json`, `background.js`, `content.js`, `popup.html`, `popup.js`, `content.css`, and the `icons` folder).
2. Rename the zip file with a `.xpi` extension.
3. To install, drag and drop the `.xpi` file into Firefox, or use `about:addons` and select "Install Add-on from file".

## Usage

1. After installation, click the extension icon in the Firefox toolbar to open the popup.
2. Use the toggle switch to enable or disable the extension's functionality.
3. On supported websites (like sentencesearch.neocities.org), copy buttons will automatically appear next to audio elements.
4. Click the respective buttons to copy:
   - **Audio URL**: Copies the URL of the Japanese audio file.
   - **Japanese Text**: Copies the associated Japanese text.
   - **English Text**: Copies the corresponding English translation.

## Contributing

Contributions are welcome! If you'd like to improve this extension:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes and test thoroughly.
4. Submit a pull request with a clear description of your improvements.

For bug reports or feature requests, please open an issue on the repository.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.