const chat = document.getElementById('chat');
 form = document.getElementById('chat-form');
const input = document.getElementById('message');
const voiceStatuconsts = document.getElementById('voice-status');
let memories = JSON.parse(localStorage.getItem('chomu_memories') || '[]');

function saveMemories() {
  localStorage.setItem('chomu_memories', JSON.stringify(memories));
}

function addBubble(text, who) {
  const article = document.createElement('article');
  article.className = 'bubble ' + who;
  const p = document.createElement('p');
  p.textContent = text;
  if (who === 'assistant') {
    const b = document.createElement('b');
    b.textContent = 'CHOMU';
    article.appendChild(b);
  }
  article.appendChild(p);
  chat.appendChild(article);
  article.scrollIntoView({behavior:'smooth', block:'nearest'});
}

function demoReply(message) {
  const bangla = /[\u0980-\u09FF]/.test(message);
  if (bangla) return 'তোমার প্রশ্নটি পেয়েছি। এখন আমি prototype mode-এ আছি। পরের ধাপে নিরাপদ AI backend যুক্ত করব, তখন আরও ভালোভাবে উত্তর দিতে পারব।';
  return 'I received your message. CHOMU is currently in prototype mode. In the next step, we will connect a real AI backend so I can answer questions and help with tasks.';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  addBubble(message, 'user');
  input.value = '';
  setTimeout(() => addBubble(demoReply(message), 'assistant'), 350);
});

document.querySelectorAll('.prompt').forEach(button => {
  button.addEventListener('click', () => {
    input.value = button.dataset.prompt;
    input.focus();
  });
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
document.getElementById('mic').addEventListener('click', () => {
  if (!SpeechRecognition) {
    voiceStatus.textContent = 'Voice input is not supported in this browser. Try Chrome on Android.';
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = 'bn-BD';
  recognition.interimResults = false;
  recognition.onstart = () => voiceStatus.textContent = 'Listening… speak now';
  recognition.onresult = event => {
    input.value = event.results[0][0].transcript;
    voiceStatus.textContent = 'Voice captured. Tap send to submit.';
  };
  recognition.onerror = () => voiceStatus.textContent = 'Could not hear clearly. Please try again.';
  recognition.onend = () => { if (voiceStatus.textContent === 'Listening… speak now') voiceStatus.textContent = 'Prototype mode · AI connection will be added next'; };
  recognition.start();
});

document.querySelectorAll('.bottom-nav button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.bottom-nav button').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const tab = button.dataset.tab;
    if (tab === 'memory') addBubble('Memory settings will be added in a later step. You will be able to review and delete saved items.', 'assistant');
    if (tab === 'settings') addBubble('Settings will include language, voice, personality and privacy controls.', 'assistant');
    if (tab === 'chat') input.focus();
  });
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
}
