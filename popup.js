const button = document.getElementById('select');
const error = document.getElementById('error');

document.documentElement.lang = chrome.i18n.getMessage('languageTag');
document.title = chrome.i18n.getMessage('extensionName');
for (const element of document.querySelectorAll('[data-i18n]')) {
  element.textContent = chrome.i18n.getMessage(element.dataset.i18n);
}

button.addEventListener('click', async () => {
  button.disabled = true;
  error.textContent = '';
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const response = await chrome.runtime.sendMessage({ type: 'arm', tabId: tab.id });
    if (!response?.ok) throw new Error();
    window.close();
  } catch {
    error.textContent = chrome.i18n.getMessage('pageNotSupported');
    button.disabled = false;
  }
});
