# Contributing to Link Real de Download

Thanks for your interest. Issues and pull requests can be in English or Portuguese. *Pode escrever em português.*

## Where to start

- Issues labeled [`good first issue`](https://github.com/Henriquehoff4/link-real-download/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) are small and say which files to touch.
- If the extension misses the link on some site, open an issue with the page address and what you clicked. Please leave out pages that need a login or that carry personal data in the address.

## Setting up

There is no build step and there are no dependencies.

1. Clone the repository.
2. Open `chrome://extensions` or `edge://extensions` and turn on developer mode.
3. Choose "Load unpacked" and select the folder.
4. After each change, click the reload button on the extension card and reload the page you are testing.

## How it is organized

- `popup.html`, `popup.js`: the button that starts the selection.
- `content.js`: the click reader and the results panel shown on the page.
- `hook.js`: runs in the page and notices `fetch`, `XMLHttpRequest`, `window.open` and `createObjectURL`.
- `_locales`: the text in each language.
- `service-worker.js`: watches requests and downloads after the click, and ranks the candidates.

## Before you open a pull request

- `node --check` passes for each `.js` file, and so does `node scripts/check.mjs`. GitHub runs both for every pull request.
- Test on at least one direct link and one button that builds the download with JavaScript, and say which pages you used.
- One subject per pull request.
- Interface changes come with a before and after screenshot.

If you used an AI tool, that is fine, as long as you read the code, tested it and can explain it.

## Things to keep in mind

- Text on screen needs both languages: add it to `_locales/en/messages.json` and `_locales/pt_BR/messages.json`. If you do not speak Portuguese, write the English and say so in the pull request.
- Nothing leaves the browser: no analytics and no external requests.
- Captured addresses stay in memory and are dropped with the session.
- A new permission needs a very good reason. Explain it in the pull request.

## Reporting a security problem

Please do not open a public issue. Use [private vulnerability reporting](https://github.com/Henriquehoff4/link-real-download/security/advisories/new).

## License

By contributing, you agree that your work is released under the [MIT License](LICENSE).
