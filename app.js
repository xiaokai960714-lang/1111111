const chatForm = document.getElementById('chat-form');
const chatWindow = document.getElementById('chat-window');
const chatInput = document.getElementById('chat-input');

function appendMessage(who, text){
  const el = document.createElement('div');
  el.className = 'message ' + who;
  el.textContent = text;
  chatWindow.appendChild(el);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

chatForm.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const text = chatInput.value.trim();
  if(!text) return;
  appendMessage('user', text);
  chatInput.value = '';

  const resp = await fetch('/api/chat', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({messages:[{role:'user', content:text}]})});
  if(!resp.ok){ appendMessage('bot','系統錯誤，請稍後再試'); return; }
  const data = await resp.json();
  appendMessage('bot', data.reply || '抱歉，沒有回覆');
});

const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const form = new FormData(contactForm);
  const payload = Object.fromEntries(form.entries());
  const resp = await fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)});
  if(resp.ok){ alert('已送出，感謝您！'); contactForm.reset(); } else { alert('送出失敗'); }
});
