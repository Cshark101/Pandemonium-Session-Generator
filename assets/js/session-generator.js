const sessionInput = document.getElementById('sessionId');
const generateButton = document.getElementById('generateButton');
const copyButton = document.getElementById('copyButton');
const resetButton = document.getElementById('resetButton');
const lengthRange = document.getElementById('lengthRange');
const lengthValue = document.getElementById('lengthValue');

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

function generateSessionId(length = 32) {
  const array = new Uint8Array(length);
  window.crypto.getRandomValues(array);

  return Array.from(array)
    .map((value) => alphabet[value % alphabet.length])
    .join('');
}

function updateSessionDisplay(value) {
  sessionInput.value = value;
}

function handleGenerate() {
  const length = Number(lengthRange.value);
  const sessionId = generateSessionId(length);
  updateSessionDisplay(sessionId);
}

function handleCopy() {
  const value = sessionInput.value.trim();
  if (!value) {
    navigator.clipboard.writeText('');
    return;
  }

  navigator.clipboard.writeText(value).then(() => {
    copyButton.textContent = 'Copied!';
    setTimeout(() => {
      copyButton.textContent = 'Copy';
    }, 1200);
  });
}

function handleReset() {
  sessionInput.value = '';
}

lengthRange.addEventListener('input', () => {
  lengthValue.textContent = lengthRange.value;
});

generateButton.addEventListener('click', handleGenerate);
copyButton.addEventListener('click', handleCopy);
resetButton.addEventListener('click', handleReset);

// Generate a default ID on load for immediate use.
handleGenerate();
