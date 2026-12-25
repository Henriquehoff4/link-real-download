# Link Real de Download

[![CI](https://github.com/Henriquehoff4/link-real-download/actions/workflows/ci.yml/badge.svg)](https://github.com/Henriquehoff4/link-real-download/actions/workflows/ci.yml)

[Português](README.pt-BR.md)

A Chrome and Edge extension (Manifest V3) that finds the real file address behind a download button. The name means "real download link".

The extension is in English and Brazilian Portuguese, and follows the language of the browser. In English it is called "Real Download Link".

![Extension popup, with the "Select download" button](docs/screenshots/en/popup.png)

## Install

The extension is not in the Chrome Web Store, so you load it by hand:

1. Download this repository (**Code**, then **Download ZIP**) and extract it.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on developer mode.
3. Choose "Load unpacked" and select the extracted folder.

## How to use it

1. Open the page that has the download button.
2. Click the extension icon and then "Select download".
3. Click the page's own download button. The extension lists the file addresses it saw right after your click.

## Permissions

- `activeTab` and `scripting`: add the click reader to the tab where you started the extension.
- `webRequest`: watch the requests made right after the click, to find the file address.
- `downloads`: notice downloads started by the browser.
- `host_permissions: <all_urls>`: the button can be on any site.

Nothing leaves your browser. The addresses it captures stay in memory and are dropped with the session.

## Contributing

Issues and pull requests are welcome, in English or Portuguese. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
