const nameInput = document.getElementById('name-input');
const startButton = document.getElementById('start-button');
const result = document.getElementById('result');

const STORAGE_KEY = 'codex-hello-name';

function formatGreeting(name) {
  const now = new Date().toLocaleString();
  return `你好，${name}！现在时间：${now}`;
}

function showMessage(message, type = 'success') {
  result.textContent = message;
  result.classList.remove('success', 'error');
  result.classList.add(type);
}

function handleSubmit() {
  const name = nameInput.value.trim();

  if (!name) {
    showMessage('请先输入你的名字，我们好为你打招呼。', 'error');
    return;
  }

  localStorage.setItem(STORAGE_KEY, name);
  showMessage(formatGreeting(name), 'success');
}

function init() {
  const savedName = localStorage.getItem(STORAGE_KEY);

  if (savedName) {
    nameInput.value = savedName;
    showMessage(formatGreeting(savedName), 'success');
  }

  startButton.addEventListener('click', handleSubmit);
  nameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      handleSubmit();
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
